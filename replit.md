# CANSLIM Stock Analyzer

A web app that evaluates stocks based on the CANSLIM investing methodology.

## What it does

Users enter a stock ticker symbol (e.g., AAPL, RELIANCE.NS, TCS.NS) and the app fetches live data via yfinance and scores the stock across the 7 CANSLIM criteria:

- **C** — Current quarterly earnings growth
- **A** — Annual earnings growth
- **N** — New highs / price near 52-week high
- **S** — Supply & demand (trading volume)
- **L** — Leader vs laggard (price vs 6-month average)
- **I** — Institutional sponsorship
- **M** — Market trend (assumed positive in basic model)

Scores are out of 90. Results include a rating (Strong / Moderate / Weak), stock overview, and a 6-month price chart.

## Stack

- Python 3.11
- Flask (web server)
- yfinance (live stock data)
- pandas (data processing)
- Chart.js (frontend price chart via CDN)

## Structure

- `main.py` — Flask app with `/analyze` POST endpoint
- `templates/index.html` — Frontend UI with dark theme

## Running the app

The app runs via the "Start application" workflow:

```
python main.py
```

Serves on port 5000.
