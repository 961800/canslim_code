import { Code2, Briefcase } from "lucide-react"
import { SectionHeading } from "./section-heading"

const roles = [
  {
    title: "AR Innovations India — Business Portfolio",
    location: "Bengaluru · Remote",
    points: ["Designed and developed a business portfolio website using HTML, CSS, and JavaScript."],
    stack: ["HTML", "CSS", "JavaScript"],
  },
  {
    title: "Personal Portfolio — Masters Student",
    location: "Kerala · Remote",
    points: ["Built a personal portfolio using HTML/CSS/JS and integrated ChatGPT."],
    stack: ["HTML", "CSS", "JavaScript", "ChatGPT API"],
  },
]

export function Experience() {
  return (
    <section className="mc-dirt py-16 md:py-24">
      <div className="mx-auto max-w-6xl px-4">
        <SectionHeading
          id="experience"
          label="Adventure Log"
          title="Experience"
          icon={<Briefcase className="size-6 text-accent" />}
        />

        <div className="mc-block mb-8 inline-flex items-center gap-2 bg-accent px-4 py-2 font-mono text-[10px] uppercase text-accent-foreground">
          Freelancing · 2024 – current
        </div>

        <div className="grid gap-6 md:grid-cols-2">
          {roles.map((r) => (
            <article key={r.title} className="mc-block flex flex-col gap-4 bg-card p-6">
              <div className="flex items-start gap-3">
                <span className="mc-block flex size-10 shrink-0 items-center justify-center bg-grass text-primary-foreground">
                  <Code2 className="size-5" aria-hidden="true" />
                </span>
                <div>
                  <h3 className="text-xl leading-snug text-card-foreground">{r.title}</h3>
                  <p className="text-base text-muted-foreground">{r.location}</p>
                </div>
              </div>
              <ul className="flex flex-col gap-2">
                {r.points.map((p) => (
                  <li key={p} className="text-lg leading-relaxed text-card-foreground">
                    {"> "}
                    {p}
                  </li>
                ))}
              </ul>
              <div className="mt-auto flex flex-wrap gap-2">
                {r.stack.map((s) => (
                  <span
                    key={s}
                    className="mc-block bg-secondary px-2 py-1 font-mono text-[9px] text-secondary-foreground"
                  >
                    {s}
                  </span>
                ))}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
