import Image from "next/image"
import { MapPin, GraduationCap } from "lucide-react"

export function Hero() {
  return (
    <section id="top" className="mc-sky relative overflow-hidden border-b-4 border-border">
      <div className="mx-auto grid max-w-6xl items-center gap-10 px-4 py-16 md:grid-cols-2 md:py-24">
        <div className="flex flex-col items-start gap-6">
          <span className="mc-block bg-grass px-3 py-2 font-mono text-[10px] uppercase tracking-widest text-primary-foreground">
            Data Science Undergrad
          </span>

          <h1 className="font-mono text-3xl leading-relaxed text-foreground pixel-shadow md:text-4xl">
            <span className="text-balance">Darakesu Hemanth Ponnaganti</span>
          </h1>

          <p className="max-w-md text-xl leading-relaxed text-foreground/90">
            I build end-to-end ML pipelines, plug LLMs into real-world workflows, and craft
            full-stack web apps. Currently mining for internship opportunities.
          </p>

          <div className="flex flex-wrap gap-3">
            <span className="mc-block flex items-center gap-2 bg-card px-3 py-2 text-lg text-card-foreground">
              <GraduationCap className="size-5 text-primary" aria-hidden="true" />
              ANITS · CGPA 8.8/10
            </span>
            <span className="mc-block flex items-center gap-2 bg-card px-3 py-2 text-lg text-card-foreground">
              <MapPin className="size-5 text-destructive" aria-hidden="true" />
              Visakhapatnam, India
            </span>
          </div>

          <div className="flex flex-wrap gap-4 pt-2">
            <a
              href="#projects"
              className="mc-btn bg-grass px-5 py-3 font-mono text-[11px] uppercase text-primary-foreground"
            >
              View Projects
            </a>
            <a
              href="#contact"
              className="mc-btn bg-accent px-5 py-3 font-mono text-[11px] uppercase text-accent-foreground"
            >
              Get In Touch
            </a>
          </div>
        </div>

        <div className="flex justify-center">
          <div className="mc-block bg-card p-3">
            <Image
              src="/mc-hero.png"
              alt="Pixel-art Minecraft-style diorama of a developer on a grass block with a laptop and floating data blocks"
              width={520}
              height={520}
              priority
              className="h-auto w-full max-w-md"
            />
          </div>
        </div>
      </div>
    </section>
  )
}
