import { Navbar } from "@/components/portfolio/navbar"
import { Hero } from "@/components/portfolio/hero"
import { About } from "@/components/portfolio/about"
import { Experience } from "@/components/portfolio/experience"
import { Freelancing } from "@/components/portfolio/freelancing"
import { Projects } from "@/components/portfolio/projects"
import { Skills } from "@/components/portfolio/skills"
import { Experimentation } from "@/components/portfolio/experimentation"
import { Achievements } from "@/components/portfolio/achievements"
import { Certifications } from "@/components/portfolio/certifications"
import { Contact } from "@/components/portfolio/contact"

export default function Page() {
  return (
    <main className="min-h-screen bg-background">
      <Navbar />
      <Hero />
      <About />
      <Experience />
      <Freelancing />
      <Projects />
      <Skills />
      <Experimentation />
      <Achievements />
      <Certifications />
      <Contact />

      <footer className="mc-dirt border-t-4 border-border py-6 text-center">
        <p className="font-mono text-[10px] uppercase text-primary-foreground pixel-shadow">
          Crafted by Hemanth Ponnaganti · Built block by block
        </p>
      </footer>
    </main>
  )
}
