import type { ReactNode } from "react"

export function SectionHeading({
  id,
  label,
  title,
  icon,
}: {
  id: string
  label: string
  title: string
  icon?: ReactNode
}) {
  return (
    <div id={id} className="scroll-mt-24 mb-8 flex flex-col items-center text-center">
      <span className="mc-block bg-accent text-accent-foreground px-3 py-2 font-mono text-[10px] uppercase tracking-widest">
        {label}
      </span>
      <h2 className="mt-5 flex items-center gap-3 font-mono text-2xl leading-relaxed text-foreground pixel-shadow md:text-3xl">
        {icon ? <span aria-hidden="true">{icon}</span> : null}
        <span className="text-balance">{title}</span>
      </h2>
    </div>
  )
}
