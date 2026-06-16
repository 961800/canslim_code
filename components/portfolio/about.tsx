import Image from "next/image"
import { SectionHeading } from "./section-heading"

const education = [
  {
    school: "B.Tech in Data Science — ANITS",
    place: "Visakhapatnam",
    period: "2023 – 2027",
    score: "CGPA 8.8 / 10",
  },
  {
    school: "Intermediate (MPC) — Narayana Junior College",
    place: "NAD, Visakhapatnam",
    period: "2021 – 2023",
    score: "92%",
  },
  {
    school: "Secondary School (SSC) — Sri Chaitanya Techno School",
    place: "NAD, Visakhapatnam",
    period: "2021",
    score: "GPA 10 / 10",
  },
]

export function About() {
  return (
    <section className="bg-background py-16 md:py-24">
      <div className="mx-auto max-w-6xl px-4">
        <SectionHeading id="about" label="Spawn Point" title="About Me" />

        <div className="grid gap-8 md:grid-cols-5">
          <div className="mc-block bg-card p-6 md:col-span-3">
            <div className="mb-4 flex items-center gap-3">
              <Image src="/grass-block.png" alt="" width={40} height={40} className="size-10" />
              <h3 className="font-mono text-base text-card-foreground">Player Bio</h3>
            </div>
            <p className="text-xl leading-relaxed text-card-foreground">
              Skilled and motivated Data Science undergraduate with hands-on experience in
              Python, Machine Learning, and SQL. Proven ability to build end-to-end ML
              pipelines, integrate LLMs into real-world workflows, and develop full-stack web
              applications. Actively seeking internship opportunities to apply data-driven
              insights and contribute to impactful projects.
            </p>
          </div>

          <div className="mc-block bg-card p-6 md:col-span-2">
            <h3 className="mb-4 font-mono text-base text-card-foreground">Education Tree</h3>
            <ul className="flex flex-col gap-4">
              {education.map((e) => (
                <li key={e.school} className="border-l-4 border-primary pl-4">
                  <p className="text-lg leading-snug text-card-foreground">{e.school}</p>
                  <p className="text-base text-muted-foreground">
                    {e.place} · {e.period}
                  </p>
                  <span className="mc-block mt-1 inline-block bg-grass px-2 py-0.5 font-mono text-[9px] text-primary-foreground">
                    {e.score}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  )
}
