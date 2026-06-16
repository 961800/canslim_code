import { BadgeCheck, ExternalLink } from "lucide-react"
import { SectionHeading } from "./section-heading"

const certifications = [
  { name: "SQL Certificate", issuer: "HackerRank", href: "https://drive.google.com/file/d/1k3Y2isIRmehZ52hxREo3f097jykJzBVK/view?usp=sharing" },
  { name: "Fundamentals of Artificial Intelligence", issuer: "NPTEL", href: null },
  { name: "Networking & Packet Tracer", issuer: "Cisco", href: null },
  { name: "GFG Workshop", issuer: "GeeksForGeeks", href: null },
  { name: "Samyuktha Workshop & Hackathon", issuer: "Participant", href: null },
]

export function Certifications() {
  return (
    <section className="mc-dirt py-16 md:py-24">
      <div className="mx-auto max-w-6xl px-4">
        <SectionHeading
          id="certifications"
          label="Enchantments"
          title="Certifications"
          icon={<BadgeCheck className="size-6 text-accent" />}
        />

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {certifications.map((c) => {
            const inner = (
              <>
                <span className="mc-block flex size-10 shrink-0 items-center justify-center bg-primary text-primary-foreground">
                  <BadgeCheck className="size-5" aria-hidden="true" />
                </span>
                <div className="flex-1">
                  <h3 className="text-lg leading-tight text-card-foreground">{c.name}</h3>
                  <p className="font-mono text-[9px] uppercase text-muted-foreground">{c.issuer}</p>
                </div>
                {c.href ? (
                  <ExternalLink className="size-4 shrink-0 text-primary" aria-hidden="true" />
                ) : null}
              </>
            )
            return c.href ? (
              <a
                key={c.name}
                href={c.href}
                target="_blank"
                rel="noopener noreferrer"
                className="mc-block mc-hover flex items-start gap-3 bg-card p-5"
              >
                {inner}
              </a>
            ) : (
              <div key={c.name} className="mc-block mc-hover flex items-start gap-3 bg-card p-5">
                {inner}
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
