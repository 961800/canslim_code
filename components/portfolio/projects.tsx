import { Trophy, GitBranch, ExternalLink, FileText, Briefcase } from "lucide-react"
import { SectionHeading } from "./section-heading"

const projects = [
  {
    title: "Log Classification System",
    tag: "CLI Tool",
    award: null,
    points: [
      "CLI-based log message classifier handling multi-source log data with a 3-tier strategy.",
      "Regex for rule-based matching, BERT vectorization for ML classification, and Groq LLM for unstructured samples.",
    ],
    stack: ["Python", "Regex", "HuggingFace BERT", "Scikit-learn", "Groq API"],
    links: [
      { icon: GitBranch, label: "Code", href: "https://github.com/047harry/log_classification_system" },
      { icon: ExternalLink, label: "Demo", href: "https://drive.google.com/file/d/1Id4TiFSEOrBJgqSoFbcrQFuNQ3BNXOEZ/view?usp=sharing" },
    ],
  },
  {
    title: "AI-Agent (Clawd bot)",
    tag: "Automation",
    award: null,
    points: [
      "Hosted on an AWS VPS with Telegram as the chat interface, powered by the Gemini API.",
      "Automated my daily Google Keep goals, improving working efficiency.",
    ],
    stack: ["AWS VPS", "Telegram", "Gemini API"],
    links: [
      { icon: ExternalLink, label: "Demo", href: "https://drive.google.com/file/d/1e-VEZdf5R8UbBp8tLLPH-x6Y4nR1OtHL/view?usp=sharing" },
      { icon: Briefcase, label: "Post", href: "https://www.linkedin.com/posts/hemanth-ponnaganti_moltbot-aws-ec2-ugcPost-7425180402035892224-N43L/?utm_source=social_share_send&utm_medium=member_desktop_web&rcm=ACoAAEeVwF4BMWyHNhM9lr1BAc6Nhwa01Eg0Lnk" },
    ],
  },
  {
    title: "RAG-Powered Q&A Chatbot",
    tag: "LLM / RAG",
    award: null,
    points: [
      "Eliminated hallucinations with 100% grounded answers and page citations via a LangChain-Groq RAG pipeline.",
      "Delivered answers in under 1.5 seconds through a voice-enabled Streamlit UI.",
    ],
    stack: ["LangChain", "Groq", "Streamlit"],
    links: [
      { icon: GitBranch, label: "Code", href: "https://github.com/047harry/RAG-PDF-Chatbot" },
      { icon: ExternalLink, label: "Demo", href: "https://drive.google.com/file/d/1PXK382Jy3w28mTeGDjDy-XFc3hQ7TfsX/view?usp=sharing" },
    ],
  },
  {
    title: "AI Personalized Website for Students",
    tag: "Full-Stack · Deployed",
    award: "2nd Place — Smart India Hackathon",
    points: [
      "Full-stack AI-powered personalized learning platform built for the Smart India Hackathon.",
      "Adapts content recommendations based on individual student performance and learning patterns.",
    ],
    stack: ["Node.js", "Express", "JavaScript", "AI APIs"],
    links: [
      { icon: GitBranch, label: "Code", href: "https://github.com/047harry/AI_Career_Guidance" },
      { icon: ExternalLink, label: "Demo", href: "https://drive.google.com/file/d/1e5CCwIrvK_rmvv49WlFDh_Z--OKTSObj/view?usp=sharing" },
    ],
  },
  {
    title: "Data Analysis — Sex Crime Rate",
    tag: "Data / BI",
    award: null,
    points: [
      "Exploratory data analysis on crime-rate data (pre/post 2018 policy change in India).",
      "Concluded multiple historical factors — not a single cause — influence the rate.",
    ],
    stack: ["Python", "Power BI"],
    links: [
      { icon: GitBranch, label: "Code", href: "https://github.com/047harry/IND_SWE-sex-crime-rate" },
      { icon: FileText, label: "Report", href: "https://drive.google.com/file/d/1do47iFf7aYZWIM5_MlIfoxJR-yj4Dr5p/view?usp=sharing" },
    ],
  },
]

export function Projects() {
  return (
    <section className="mc-sky py-16 md:py-24">
      <div className="mx-auto max-w-6xl px-4">
        <SectionHeading id="projects" label="Crafting Table" title="Projects" />

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {projects.map((p) => (
            <article key={p.title} className="mc-block mc-hover flex flex-col gap-3 bg-card p-5">
              <span className="mc-block w-fit bg-primary px-2 py-1 font-mono text-[9px] uppercase text-primary-foreground">
                {p.tag}
              </span>
              <h3 className="text-xl leading-snug text-card-foreground">{p.title}</h3>

              {p.award ? (
                <span className="mc-block flex items-center gap-2 bg-accent px-2 py-1 text-base text-accent-foreground">
                  <Trophy className="size-4 shrink-0" aria-hidden="true" />
                  {p.award}
                </span>
              ) : null}

              <ul className="flex flex-col gap-2">
                {p.points.map((pt) => (
                  <li key={pt} className="text-lg leading-relaxed text-card-foreground">
                    {"> "}
                    {pt}
                  </li>
                ))}
              </ul>

              <div className="flex flex-wrap gap-2 pt-2">
                {p.stack.map((s) => (
                  <span
                    key={s}
                    className="mc-block bg-secondary px-2 py-1 font-mono text-[9px] text-secondary-foreground"
                  >
                    {s}
                  </span>
                ))}
              </div>

              <div className="mt-auto flex flex-wrap gap-2 pt-3">
                {p.links.map((l) => {
                  const Icon = l.icon
                  return (
                    <a
                      key={l.label}
                      href={l.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mc-btn flex items-center gap-2 bg-grass px-3 py-2 font-mono text-[9px] uppercase text-primary-foreground"
                    >
                      <Icon className="size-4 shrink-0" aria-hidden="true" />
                      {l.label}
                    </a>
                  )
                })}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
