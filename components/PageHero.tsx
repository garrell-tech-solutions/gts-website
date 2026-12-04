import type { ReactNode } from 'react'
import { EYEBROW } from './SectionHeading'

interface Props {
  eyebrow: string
  title: string
  headingId: string
  lead?: string
  aside?: ReactNode
  children?: ReactNode
}

// The green ground runs up to the header, so the section cancels the gap <main> keeps above pages.
export default function PageHero({ eyebrow, title, headingId, lead, aside, children }: Props) {
  return (
    <section
      aria-labelledby={headingId}
      className="bleed -mt-main-top [--bleed-ground:var(--color-primary-900)]"
    >
      <div className="h-px bg-white/15" />
      <div className="flex flex-col gap-8 py-12 sm:py-16 lg:flex-row lg:items-center lg:justify-between lg:gap-12">
        <div>
          <p className={`${EYEBROW} text-primary-300`}>{eyebrow}</p>
          <div className="bg-gold mt-3.5 h-px w-12" />
          <h1
            id={headingId}
            className="mt-6 text-4xl leading-[1.08] font-semibold tracking-tight text-white sm:text-5xl xl:text-6xl"
          >
            {title}
          </h1>
          {lead && <p className="text-primary-200 mt-4 max-w-xl text-lg sm:text-xl">{lead}</p>}
        </div>
        {aside}
      </div>
      {children}
    </section>
  )
}
