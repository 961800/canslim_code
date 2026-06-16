import { Trophy, ExternalLink } from "lucide-react"
import { SectionHeading } from "./section-heading"

const achievements = [
  {
    title: "2nd Place — Smart India Hackathon",
    text: "Secured runner-up at SIH, one of India's largest hackathons.",
    href: "https://github.com/047harry/AI_Career_Guidance",
    linkLabel: "View Project",
  },
  {
    title: "Excelerate Workshop",
    text: "Organised a Power BI & Excel workshop for students.",
    href: "https://www.linkedin.com/posts/hemanth-ponnaganti_excelerate-workshop-a-grand-success-ugcPost-7371921361046458368-4A0S/?utm_source=social_share_send&utm_medium=member_desktop_web&rcm=ACoAAEeVwF4BMWyHNhM9lr1BAc6Nhwa01Eg0Lnk",
    linkLabel: "View Post",
  },
  {
    title: "Dashboard War",
    text: "Organised a district-level data analytics competition with ANITS.",
    href: null,
    linkLabel: null,
  },
]

export function Achievements() {
  return (
    <section className="mc-sky py-16 md:py-24">
      <div className="mx-auto max-w-6xl px-4">
        <SectionHeading
          id="achievements"
          label="Diamond Tier"
          title="Achievements"
          icon={<Trophy className="size-6 text-accent" />}
        />

        <div className="grid gap-6 md:grid-cols-3">
          {achievements.map((a) => (
            <div key={a.title} className="mc-block mc-hover flex flex-col gap-3 bg-card p-5">
              <span className="mc-block flex size-10 items-center justify-center bg-accent text-accent-foreground">
                <Trophy className="size-5" aria-hidden="true" />
              </span>
              <h3 className="text-xl text-card-foreground">{a.title}</h3>
              <p className="text-lg leading-relaxed text-card-foreground">{a.text}</p>
              {a.href ? (
                <a
                  href={a.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mc-btn mt-auto flex w-fit items-center gap-2 bg-grass px-3 py-2 font-mono text-[9px] uppercase text-primary-foreground"
                >
                  <ExternalLink className="size-4 shrink-0" aria-hidden="true" />
                  {a.linkLabel}
                </a>
              ) : null}
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
