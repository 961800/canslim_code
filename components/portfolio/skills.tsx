import { Terminal, Globe, BarChart3, Wrench } from "lucide-react"
import { SectionHeading } from "./section-heading"

const groups = [
  { icon: Terminal, label: "Languages", items: ["Java", "Python", "C", "JavaScript", "MySQL"] },
  { icon: Globe, label: "Web & Tools", items: ["HTML/CSS", "Git"] },
  { icon: BarChart3, label: "Data & BI", items: ["Power BI", "Excel (Advanced)"] },
  { icon: Wrench, label: "Other", items: ["Automation Anywhere", "Adobe Premiere Pro", "Photoshop"] },
]

export function Skills() {
  return (
    <section className="bg-background py-16 md:py-24">
      <div className="mx-auto max-w-6xl px-4">
        <SectionHeading id="skills" label="Inventory" title="Technical Skills" />

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {groups.map((g) => {
            const Icon = g.icon
            return (
              <div key={g.label} className="mc-block flex flex-col gap-4 bg-card p-5">
                <div className="flex items-center gap-3">
                  <span className="mc-block flex size-9 items-center justify-center bg-grass text-primary-foreground">
                    <Icon className="size-5" aria-hidden="true" />
                  </span>
                  <h3 className="font-mono text-[11px] uppercase text-card-foreground">{g.label}</h3>
                </div>
                <ul className="flex flex-wrap gap-2">
                  {g.items.map((item) => (
                    <li
                      key={item}
                      className="mc-block bg-secondary px-2 py-1.5 text-base text-secondary-foreground"
                    >
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
