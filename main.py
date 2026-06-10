from flask import Flask, render_template, request, jsonify, make_response
import yfinance as yf
import pandas as pd
import json
import os
from concurrent.futures import ThreadPoolExecutor, as_completed
from datetime import datetime, timezone

app = Flask(__name__)

# Load NSE stock directory once at startup
NSE_STOCKS = []
_nse_path = os.path.join(os.path.dirname(__file__), 'nse_stocks.json')
if os.path.exists(_nse_path):
    with open(_nse_path) as f:
        NSE_STOCKS = json.load(f)

_nse_index = [(s['name'].lower(), s['symbol'].lower(), s) for s in NSE_STOCKS]


def search_nse(query, limit=12):
    q = query.lower().strip()
    if not q:
        return []
    results = []
    starts = [s for name, sym, s in _nse_index if name.startswith(q) or sym.startswith(q)]
    contains = [s for name, sym, s in _nse_index if q in name or q in sym]
    seen = set()
    for s in starts + contains:
        key = s['symbol']
        if key not in seen:
            seen.add(key)
            results.append(s)
        if len(results) >= limit:
            break
    return results


def safe_float(v):
    try:
        f = float(v)
        return None if pd.isna(f) else f
    except Exception:
        return None


def extract_series(df, row_key, max_periods=8, use_year=True):
    if df is None or df.empty or row_key not in df.index:
        return None
    cols = df.columns[:max_periods]
    if use_year:
        dates = [str(c.year) for c in cols]
    else:
        dates = [str(c.date()) if hasattr(c, 'date') else str(c) for c in cols]
    vals = [safe_float(df.loc[row_key, c]) for c in cols]
    # Return chronological order (oldest first)
    return {'dates': list(reversed(dates)), 'values': list(reversed(vals))}


def calculate_score(info, hist):
    score = 0
    details = []

    val = info.get('earningsQuarterlyGrowth')
    if val is not None:
        if val > 0.1:
            score += 15
            details.append({"letter": "C", "status": "pass", "text": f"Strong quarterly earnings growth ({val*100:.1f}%)"})
        else:
            details.append({"letter": "C", "status": "fail", "text": f"Weak quarterly earnings growth ({val*100:.1f}%)"})
    else:
        details.append({"letter": "C", "status": "warn", "text": "Quarterly earnings data not available"})

    val = info.get('earningsGrowth')
    if val is not None:
        if val > 0.1:
            score += 15
            details.append({"letter": "A", "status": "pass", "text": f"Strong annual earnings growth ({val*100:.1f}%)"})
        else:
            details.append({"letter": "A", "status": "fail", "text": f"Weak annual earnings growth ({val*100:.1f}%)"})
    else:
        details.append({"letter": "A", "status": "warn", "text": "Annual earnings data not available"})

    high = info.get('fiftyTwoWeekHigh')
    price = info.get('currentPrice') or info.get('regularMarketPrice')
    if high and price:
        pct = price / high
        if pct > 0.8:
            score += 10
            details.append({"letter": "N", "status": "pass", "text": f"Near 52-week high ({pct*100:.1f}% of high)"})
        else:
            details.append({"letter": "N", "status": "fail", "text": f"Not near 52-week high ({pct*100:.1f}% of high)"})
    else:
        details.append({"letter": "N", "status": "warn", "text": "52-week price data not available"})

    vol = info.get('averageVolume')
    today_vol = info.get('regularMarketVolume') or info.get('volume')
    if vol is not None:
        if vol > 1000000:
            score += 10
            vol_note = f" | Today: {today_vol:,}" if today_vol else ""
            details.append({"letter": "S", "status": "pass", "text": f"Good trading volume (avg {vol:,}{vol_note})"})
        else:
            details.append({"letter": "S", "status": "fail", "text": f"Low trading volume (avg {vol:,})"})
    else:
        details.append({"letter": "S", "status": "warn", "text": "Volume data not available"})

    if hist is not None and not hist.empty:
        last = float(hist['Close'].iloc[-1])
        avg = float(hist['Close'].mean())
        if last > avg:
            score += 15
            details.append({"letter": "L", "status": "pass", "text": f"Outperforming 6-month average ({last:.2f} vs avg {avg:.2f})"})
        else:
            details.append({"letter": "L", "status": "fail", "text": f"Underperforming 6-month average ({last:.2f} vs avg {avg:.2f})"})
    else:
        details.append({"letter": "L", "status": "warn", "text": "Historical price data not available"})

    inst = info.get('heldPercentInstitutions')
    if inst is not None:
        if inst > 0.3:
            score += 15
            details.append({"letter": "I", "status": "pass", "text": f"Strong institutional support ({inst*100:.1f}%)"})
        else:
            details.append({"letter": "I", "status": "fail", "text": f"Low institutional support ({inst*100:.1f}%)"})
    else:
        details.append({"letter": "I", "status": "warn", "text": "Institutional holdings data not available"})

    score += 10
    details.append({"letter": "M", "status": "warn", "text": "Market trend assumed positive (broad model)"})
    return score, details


def fetch_stock(ticker):
    candidates = [ticker]
    if '.' not in ticker:
        candidates += [ticker + '.NS', ticker + '.BO']
    for sym in candidates:
        try:
            stock = yf.Ticker(sym)
            info = stock.info
            price = info.get('currentPrice') or info.get('regularMarketPrice')
            if info and price:
                hist = stock.history(period="6mo", auto_adjust=True)
                return sym, info, hist, stock
        except Exception:
            continue
    return None, None, None, None


def analyze_one(raw_ticker):
    ticker = raw_ticker.strip().upper()
    if not ticker:
        return None
    try:
        resolved, info, hist, _ = fetch_stock(ticker)
        if not resolved:
            return {'ok': False, 'input': ticker, 'error': f'No data found for "{ticker}"'}
        score, details = calculate_score(info, hist)
        price = info.get('currentPrice') or info.get('regularMarketPrice')
        prev_close = info.get('previousClose') or info.get('regularMarketPreviousClose')
        day_change = round(price - prev_close, 2) if price and prev_close else None
        day_change_pct = round((day_change / prev_close) * 100, 2) if day_change and prev_close else None
        chart_data = []
        if hist is not None and not hist.empty:
            for date, row in hist['Close'].items():
                chart_data.append({'date': str(date.date()), 'price': round(float(row), 2)})
        return {
            'ok': True, 'input': ticker, 'ticker': resolved, 'score': score,
            'name': info.get('longName') or info.get('shortName') or resolved,
            'price': price, 'prev_close': prev_close, 'day_change': day_change,
            'day_change_pct': day_change_pct,
            'today_open': info.get('open') or info.get('regularMarketOpen'),
            'today_high': info.get('dayHigh') or info.get('regularMarketDayHigh'),
            'today_low': info.get('dayLow') or info.get('regularMarketDayLow'),
            'today_vol': info.get('regularMarketVolume') or info.get('volume'),
            'avg_vol': info.get('averageVolume'),
            'mkt_cap': info.get('marketCap'),
            'currency': info.get('currency', ''),
            'sector': info.get('sector', 'N/A'), 'industry': info.get('industry', 'N/A'),
            'high52': info.get('fiftyTwoWeekHigh'), 'low52': info.get('fiftyTwoWeekLow'),
            'details': details, 'chart': chart_data,
        }
    except Exception:
        return {'ok': False, 'input': ticker, 'error': f'Error fetching "{ticker}"'}


@app.route('/')
def index():
    resp = make_response(render_template('index.html'))
    resp.headers['Cache-Control'] = 'no-store, no-cache, must-revalidate'
    return resp


@app.route('/search')
def search():
    q = request.args.get('q', '').strip()
    resp = make_response(jsonify(search_nse(q, limit=12)))
    resp.headers['Cache-Control'] = 'no-store'
    return resp


@app.route('/stock')
def stock_detail():
    ticker = request.args.get('ticker', '').strip().upper()
    if not ticker:
        return jsonify({'ok': False, 'error': 'No ticker provided'})
    try:
        resolved, info, hist, t = fetch_stock(ticker)
        if not resolved:
            return jsonify({'ok': False, 'error': f'No data found for "{ticker}"'})

        price = info.get('currentPrice') or info.get('regularMarketPrice')
        prev_close = info.get('previousClose') or info.get('regularMarketPreviousClose')
        day_change = round(price - prev_close, 2) if price and prev_close else None
        day_change_pct = round((day_change / prev_close) * 100, 2) if day_change and prev_close else None

        # Annual financials
        fin_annual = {}
        try:
            fin = t.financials
            for key in ['Total Revenue', 'Net Income', 'Operating Income', 'EBITDA']:
                s = extract_series(fin, key, max_periods=5, use_year=True)
                if s:
                    fin_annual[key] = s
        except Exception:
            pass

        # Quarterly financials
        fin_quarterly = {}
        try:
            qfin = t.quarterly_financials
            for key in ['Total Revenue', 'Net Income']:
                s = extract_series(qfin, key, max_periods=8, use_year=False)
                if s:
                    fin_quarterly[key] = s
        except Exception:
            pass

        # Shareholding
        shareholding = {}
        try:
            major = t.major_holders
            if major is not None and not major.empty:
                rows = []
                for _, row in major.iterrows():
                    val = row.iloc[0]
                    label = str(row.iloc[1])
                    try:
                        pct = float(str(val).replace('%', '').strip())
                    except Exception:
                        pct = None
                    rows.append({'label': label, 'pct': pct})
                shareholding['major'] = rows
        except Exception:
            pass

        try:
            inst = t.institutional_holders
            if inst is not None and not inst.empty:
                inst_rows = []
                for _, row in inst.head(10).iterrows():
                    inst_rows.append({
                        'holder': str(row.get('Holder', '')),
                        'shares': safe_float(row.get('Shares', 0)),
                        'pct': safe_float(row.get('% Out', None)),
                        'value': safe_float(row.get('Value', None)),
                    })
                shareholding['institutional'] = inst_rows
        except Exception:
            pass

        # News
        news_list = []
        try:
            raw_news = t.news or []
            for item in raw_news[:12]:
                news_list.append({
                    'title': item.get('title', ''),
                    'publisher': item.get('publisher', ''),
                    'link': item.get('link', ''),
                    'published': item.get('providerPublishTime', 0),
                })
        except Exception:
            pass

        # Price history (OHLCV for chart)
        chart_data = []
        if hist is not None and not hist.empty:
            for date, row in hist.iterrows():
                chart_data.append({
                    'date': str(date.date()),
                    'open': round(float(row['Open']), 2),
                    'high': round(float(row['High']), 2),
                    'low': round(float(row['Low']), 2),
                    'close': round(float(row['Close']), 2),
                    'volume': int(row['Volume']) if not pd.isna(row['Volume']) else 0,
                })

        # CANSLIM
        score, canslim_details = calculate_score(info, hist)

        # TradingView symbol
        base_sym = resolved.replace('.NS', '').replace('.BO', '')
        if resolved.endswith('.NS'):
            tv_sym = 'NSE:' + base_sym
        elif resolved.endswith('.BO'):
            tv_sym = 'BSE:' + base_sym
        else:
            tv_sym = base_sym

        # BSE code (from ISIN lookup in our local list if available)
        bse_code = None
        nse_code = base_sym
        for s in NSE_STOCKS:
            if s['symbol'] == resolved:
                bse_code = s.get('isin', None)
                break

        resp = make_response(jsonify({
            'ok': True,
            'ticker': resolved,
            'nse_code': nse_code,
            'bse_code': bse_code,
            'tv_symbol': tv_sym,
            'name': info.get('longName') or info.get('shortName') or resolved,
            'price': price,
            'prev_close': prev_close,
            'day_change': day_change,
            'day_change_pct': day_change_pct,
            'today_open': info.get('open') or info.get('regularMarketOpen'),
            'today_high': info.get('dayHigh') or info.get('regularMarketDayHigh'),
            'today_low': info.get('dayLow') or info.get('regularMarketDayLow'),
            'today_vol': info.get('regularMarketVolume') or info.get('volume'),
            'avg_vol': info.get('averageVolume'),
            'mkt_cap': info.get('marketCap'),
            'currency': info.get('currency', 'INR'),
            'exchange': info.get('exchange', ''),
            'sector': info.get('sector', 'N/A'),
            'industry': info.get('industry', 'N/A'),
            'description': info.get('longBusinessSummary', ''),
            'high52': info.get('fiftyTwoWeekHigh'),
            'low52': info.get('fiftyTwoWeekLow'),
            'pe': safe_float(info.get('trailingPE')),
            'forward_pe': safe_float(info.get('forwardPE')),
            'pb': safe_float(info.get('priceToBook')),
            'eps': safe_float(info.get('trailingEps')),
            'dividend_yield': safe_float(info.get('dividendYield')),
            'roe': safe_float(info.get('returnOnEquity')),
            'roa': safe_float(info.get('returnOnAssets')),
            'debt_equity': safe_float(info.get('debtToEquity')),
            'current_ratio': safe_float(info.get('currentRatio')),
            'promoter_pct': safe_float(info.get('heldPercentInsiders')),
            'inst_pct': safe_float(info.get('heldPercentInstitutions')),
            'fin_annual': fin_annual,
            'fin_quarterly': fin_quarterly,
            'shareholding': shareholding,
            'news': news_list,
            'chart': chart_data,
            'score': score,
            'canslim_details': canslim_details,
            'fetched_at': datetime.now(timezone.utc).isoformat(),
        }))
        resp.headers['Cache-Control'] = 'no-store, no-cache, must-revalidate'
        return resp
    except Exception as e:
        return jsonify({'ok': False, 'error': str(e)})


@app.route('/analyze', methods=['POST'])
def analyze():
    data = request.get_json(silent=True) or {}
    raw = data.get('tickers', '')
    tickers = [t.strip() for t in raw.replace(',', ' ').split() if t.strip()]
    if not tickers:
        return jsonify({'ok': False, 'error': 'Please enter at least one stock ticker.'})
    if len(tickers) > 50:
        return jsonify({'ok': False, 'error': 'Please enter up to 50 tickers at a time.'})
    results = []
    with ThreadPoolExecutor(max_workers=20) as executor:
        futures = {executor.submit(analyze_one, t): t for t in tickers}
        for future in as_completed(futures):
            r = future.result()
            if r:
                results.append(r)
    results.sort(key=lambda x: x.get('score', -1), reverse=True)
    resp = make_response(jsonify({'ok': True, 'results': results, 'fetched_at': datetime.now(timezone.utc).isoformat()}))
    resp.headers['Cache-Control'] = 'no-store, no-cache, must-revalidate'
    return resp


if __name__ == '__main__':
    app.run(host='0.0.0.0', port=5000, debug=False)
