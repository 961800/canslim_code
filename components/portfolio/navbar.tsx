"use client"

import { useState } from "react"
import { Menu, X } from "lucide-react"

const links = [
  { href: "#about", label: "About" },
  { href: "#experience", label: "XP" },
  { href: "#freelance", label: "Freelance" },
  { href: "#projects", label: "Projects" },
  { href: "#skills", label: "Skills" },
  { href: "#experiments", label: "Lab" },
  { href: "#achievements", label: "Wins" },
  { href: "#certifications", label: "Certs" },
  { href: "#contact", label: "Contact" },
]

export function Navbar() {
  const [open, setOpen] = useState(false)

  return (
    <header className="sticky top-0 z-50 mc-dirt border-b-4 border-border">
      <nav className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3">
        <a
          href="#top"
          className="font-mono text-[11px] uppercase tracking-tight text-primary-foreground pixel-shadow md:text-sm"
        >
          {"<Hemanth/>"}
        </a>

        <ul className="hidden items-center gap-2 md:flex">
          {links.map((l) => (
            <li key={l.href}>
              <a
                href={l.href}
                className="mc-btn block bg-grass px-3 py-2 font-mono text-[10px] uppercase text-primary-foreground"
              >
                {l.label}
              </a>
            </li>
          ))}
        </ul>

        <button
          type="button"
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
          onClick={() => setOpen((v) => !v)}
          className="mc-btn flex size-10 items-center justify-center bg-grass text-primary-foreground md:hidden"
        >
          {open ? <X className="size-5" /> : <Menu className="size-5" />}
        </button>
      </nav>

      {open ? (
        <ul className="grid grid-cols-2 gap-2 px-4 pb-4 md:hidden">
          {links.map((l) => (
            <li key={l.href}>
              <a
                href={l.href}
                onClick={() => setOpen(false)}
                className="mc-btn block bg-grass px-3 py-3 text-center font-mono text-[10px] uppercase text-primary-foreground"
              >
                {l.label}
              </a>
            </li>
          ))}
        </ul>
      ) : null}
    </header>
  )
}
