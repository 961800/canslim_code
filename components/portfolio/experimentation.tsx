import { Terminal, Server, Film, FlaskConical } from "lucide-react"
import { SectionHeading } from "./section-heading"

const experiments = [
  {
    icon: Terminal,
    title: "Distro Hopper",
    text: "Booted, configured, and explored 10+ Linux distributions across daily-driver and tinkering setups.",
  },
  {
    icon: Server,
    title: "Self-Hosted Home Server",
    text: "Set up a personal home server with a self-hosted database for learning and experimentation.",
  },
  {
    icon: Film,
    title: "Creative Tooling",
    text: "Freelance video editor and photography enthusiast, experienced with the Adobe creative suite.",
  },
]

export function Experimentation() {
  return (
    <section className="mc-dirt py-16 md:py-24">
      <div className="mx-auto max-w-6xl px-4">
        <SectionHeading
          id="experiments"
          label="Creative Mode"
          title="Experimentation"
          icon={<FlaskConical className="size-6 text-accent" />}
        />

        <div className="grid gap-6 md:grid-cols-3">
          {experiments.map((e) => {
            const Icon = e.icon
            return (
              <div key={e.title} className="mc-block flex flex-col gap-3 bg-card p-5">
                <span className="mc-block flex size-10 items-center justify-center bg-grass text-primary-foreground">
                  <Icon className="size-5" aria-hidden="true" />
                </span>
                <h3 className="text-xl text-card-foreground">{e.title}</h3>
                <p className="text-lg leading-relaxed text-card-foreground">{e.text}</p>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
