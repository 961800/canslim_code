import { Mail, Phone, MapPin, Briefcase, GitBranch, Code2 } from "lucide-react"
import { SectionHeading } from "./section-heading"

const socials = [
  { icon: Briefcase, label: "LinkedIn", href: "https://linkedin.com/in/hemanth-ponnaganti" },
  { icon: GitBranch, label: "GitHub", href: "https://github.com/047harry" },
  { icon: Code2, label: "LeetCode", href: "https://leetcode.com/u/Hemanth0407/" },
]

export function Contact() {
  return (
    <section className="mc-sky py-16 md:py-24">
      <div className="mx-auto max-w-3xl px-4">
        <SectionHeading id="contact" label="Multiplayer" title="Get In Touch" />

        <div className="mc-block bg-card p-6 md:p-8">
          <p className="mb-6 text-center text-xl leading-relaxed text-card-foreground">
            Open to internships and freelance collaborations. Send a request to join the server!
          </p>

          <div className="flex flex-col gap-4">
            <a
              href="mailto:hemanthponnaganti47@gmail.com"
              className="mc-btn flex items-center gap-3 bg-grass px-4 py-3 text-lg text-primary-foreground"
            >
              <Mail className="size-5 shrink-0" aria-hidden="true" />
              hemanthponnaganti47@gmail.com
            </a>
            <a
              href="tel:+917013727704"
              className="mc-btn flex items-center gap-3 bg-grass px-4 py-3 text-lg text-primary-foreground"
            >
              <Phone className="size-5 shrink-0" aria-hidden="true" />
              +91 70137 27704
            </a>
            <div className="mc-block flex items-center gap-3 bg-secondary px-4 py-3 text-lg text-secondary-foreground">
              <MapPin className="size-5 shrink-0" aria-hidden="true" />
              Visakhapatnam - 530027, India
            </div>
          </div>

          <div className="mt-6 grid grid-cols-3 gap-3">
            {socials.map((s) => {
              const Icon = s.icon
              return (
                <a
                  key={s.label}
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mc-btn mc-hover flex flex-col items-center gap-2 bg-accent px-3 py-4 text-accent-foreground"
                >
                  <Icon className="size-6" aria-hidden="true" />
                  <span className="font-mono text-[9px] uppercase">{s.label}</span>
                </a>
              )
            })}
          </div>
        </div>
      </div>
    </section>
  )
}
