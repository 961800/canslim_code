import { Clapperboard, Camera } from "lucide-react"
import { SectionHeading } from "./section-heading"

const gigs = [
  {
    icon: Clapperboard,
    title: "Video Editor — Stock Market Content Client",
    location: "Hyderabad · Remote",
    points: [
      "Produced and edited educational stock market videos using Adobe Premiere Pro.",
      "Handled colour grading, transitions, motion graphics, and final export optimisation.",
    ],
  },
  {
    icon: Camera,
    title: "Video & Photo Editor — Instagram Influencer Client",
    location: "Visakhapatnam · Remote",
    points: [
      "Created and edited short-form Instagram reels using Adobe Premiere Pro and Photoshop.",
      "Delivered consistent visual branding through photo retouching and creative reel sequences.",
    ],
  },
]

export function Freelancing() {
  return (
    <section className="bg-background py-16 md:py-24">
      <div className="mx-auto max-w-6xl px-4">
        <SectionHeading id="freelance" label="Side Quests" title="Freelancing & Media" />

        <div className="grid gap-6 md:grid-cols-2">
          {gigs.map((g) => {
            const Icon = g.icon
            return (
              <article key={g.title} className="mc-block flex flex-col gap-4 bg-card p-6">
                <div className="flex items-start gap-3">
                  <span className="mc-block flex size-10 shrink-0 items-center justify-center bg-accent text-accent-foreground">
                    <Icon className="size-5" aria-hidden="true" />
                  </span>
                  <div>
                    <h3 className="text-xl leading-snug text-card-foreground">{g.title}</h3>
                    <p className="text-base text-muted-foreground">{g.location}</p>
                  </div>
                </div>
                <ul className="flex flex-col gap-2">
                  {g.points.map((p) => (
                    <li key={p} className="text-lg leading-relaxed text-card-foreground">
                      {"> "}
                      {p}
                    </li>
                  ))}
                </ul>
              </article>
            )
          })}
        </div>
      </div>
    </section>
  )
}
