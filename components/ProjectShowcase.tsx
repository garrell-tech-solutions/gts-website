'use client'

import { useEffect, useRef, useState, type KeyboardEvent } from 'react'
import Image from '@/components/Image'
import { BRAND_INK, EYEBROW, HAIRLINE } from '@/components/SectionHeading'
import type { Project, ProjectScreenshot } from '@/data/projectsData'

const TAB_KEY_STEPS: Record<string, number> = {
  ArrowDown: 1,
  ArrowRight: 1,
  ArrowUp: -1,
  ArrowLeft: -1,
}

const TOGGLE =
  'min-h-11 rounded-sm border px-4 text-[15px] font-semibold transition-colors duration-200'
const TOGGLE_ON =
  'border-primary-900 bg-primary-900 dark:border-primary-300 dark:bg-primary-300 text-white dark:text-gray-950'
const TOGGLE_OFF = `bg-white text-gray-900 hover:bg-mint dark:bg-gray-950 dark:text-gray-100 dark:hover:bg-gray-900 ${HAIRLINE}`

function projectIdFromHash(projects: Project[]) {
  const id = window.location.hash.slice(1)
  return projects.some((project) => project.id === id) ? id : undefined
}

function ScreenshotFrame({
  host,
  screenshot,
  eager,
}: {
  host: string
  screenshot: ProjectScreenshot
  eager: boolean
}) {
  return (
    <div
      className={`overflow-hidden rounded-sm border bg-white shadow-[0_28px_56px_-36px_rgb(3_51_4/0.5)] dark:bg-gray-950 dark:shadow-none ${HAIRLINE}`}
    >
      <div
        className={`bg-mint flex items-center gap-2 border-b px-4 py-3 dark:bg-gray-900 ${HAIRLINE}`}
      >
        {[0, 1, 2].map((dot) => (
          <span key={dot} className="bg-primary-900/20 h-2.5 w-2.5 rounded-full dark:bg-white/25" />
        ))}
        <span className="ml-2 truncate text-[13px] text-gray-700 dark:text-gray-300">{host}</span>
      </div>
      <Image
        src={screenshot.src}
        alt={screenshot.alt}
        width={1440}
        height={900}
        sizes="(min-width: 1280px) 820px, (min-width: 1024px) 65vw, 100vw"
        priority={eager}
        className="block h-auto w-full"
      />
    </div>
  )
}

function ProjectPanel({ project, eager }: { project: Project; eager: boolean }) {
  const [screenshotIndex, setScreenshotIndex] = useState(0)
  const screenshot = project.screenshots[screenshotIndex]
  const host = new URL(project.href).host

  return (
    <div className="flex flex-col gap-10">
      <figure className="flex flex-col gap-4">
        <ScreenshotFrame host={host} screenshot={screenshot} eager={eager} />
        <div className="flex flex-wrap items-center justify-between gap-x-6 gap-y-3">
          <figcaption className="text-gray-700 dark:text-gray-300">{screenshot.caption}</figcaption>
          {project.screenshots.length > 1 && (
            <div
              role="group"
              aria-label={`${project.title} screenshots`}
              className="flex flex-wrap gap-2"
            >
              {project.screenshots.map(({ label }, index) => (
                <button
                  key={label}
                  type="button"
                  aria-pressed={index === screenshotIndex}
                  onClick={() => setScreenshotIndex(index)}
                  className={`${TOGGLE} ${index === screenshotIndex ? TOGGLE_ON : TOGGLE_OFF}`}
                >
                  {label}
                </button>
              ))}
            </div>
          )}
        </div>
      </figure>

      <div className="grid gap-x-12 gap-y-8 xl:grid-cols-2">
        <div className="flex flex-col items-start gap-4">
          <p className={`${EYEBROW} ${BRAND_INK}`}>{project.kind}</p>
          <h2 className="text-primary-900 font-serif text-3xl leading-tight font-semibold tracking-tight sm:text-4xl dark:text-gray-100">
            {project.title}
          </h2>
          <p className="text-lg text-gray-700 dark:text-gray-300">{project.description}</p>
          <div className="mt-2 flex flex-wrap items-center gap-x-4 gap-y-2">
            <a
              href={project.href}
              target="_blank"
              rel="noopener noreferrer"
              className="bg-gold text-primary-900 hover:bg-gold/90 rounded-sm px-5 py-3 font-semibold transition-colors duration-200"
            >
              Visit {host}
            </a>
            {project.accessNote && (
              <span className="text-[15px] text-gray-700 dark:text-gray-300">
                {project.accessNote}
              </span>
            )}
          </div>
        </div>
        <ul className={`self-start border-b text-gray-800 dark:text-gray-200 ${HAIRLINE}`}>
          {project.highlights.map((highlight) => (
            <li key={highlight} className={`border-t py-3.5 ${HAIRLINE}`}>
              {highlight}
            </li>
          ))}
        </ul>
      </div>
    </div>
  )
}

export default function ProjectShowcase({ projects }: { projects: Project[] }) {
  const [selectedId, setSelectedId] = useState(projects[0].id)
  const tabs = useRef(new Map<string, HTMLButtonElement>())

  useEffect(() => {
    const selectFromHash = () => {
      const id = projectIdFromHash(projects)
      if (id) setSelectedId(id)
    }
    selectFromHash()
    window.addEventListener('hashchange', selectFromHash)
    return () => window.removeEventListener('hashchange', selectFromHash)
  }, [projects])

  const select = (id: string) => {
    setSelectedId(id)
    window.history.replaceState(null, '', `#${id}`)
  }

  const moveSelection = (event: KeyboardEvent<HTMLButtonElement>) => {
    const current = projects.findIndex((project) => project.id === selectedId)
    const target =
      event.key === 'Home'
        ? 0
        : event.key === 'End'
          ? projects.length - 1
          : event.key in TAB_KEY_STEPS
            ? (current + TAB_KEY_STEPS[event.key] + projects.length) % projects.length
            : undefined
    if (target === undefined) return
    event.preventDefault()
    const { id } = projects[target]
    select(id)
    tabs.current.get(id)?.focus()
  }

  return (
    <div className="grid gap-8 pt-10 sm:pt-14 lg:grid-cols-[17rem_minmax(0,1fr)] lg:gap-10">
      <div
        role="tablist"
        aria-label="Projects"
        className={`grid grid-cols-2 self-start border-t lg:grid-cols-1 ${HAIRLINE}`}
      >
        {projects.map((project) => {
          const selected = project.id === selectedId
          return (
            <button
              key={project.id}
              ref={(tab) => {
                if (tab) tabs.current.set(project.id, tab)
                else tabs.current.delete(project.id)
              }}
              type="button"
              role="tab"
              id={`project-tab-${project.id}`}
              aria-selected={selected}
              aria-controls={`project-panel-${project.id}`}
              tabIndex={selected ? 0 : -1}
              onClick={() => select(project.id)}
              onKeyDown={moveSelection}
              className={`flex flex-col gap-1 border-b border-l-2 px-4 py-4 text-left transition-colors duration-200 ${HAIRLINE} ${
                selected
                  ? 'border-l-gold dark:border-l-gold bg-white dark:bg-gray-900'
                  : 'hover:bg-mint border-l-transparent dark:border-l-transparent dark:hover:bg-gray-900'
              }`}
            >
              <span className="text-xs font-semibold tracking-[0.18em] text-gray-600 uppercase dark:text-gray-400">
                {project.kind}
              </span>
              <span
                className={`font-serif text-xl leading-snug font-semibold ${
                  selected ? BRAND_INK : 'text-gray-900 dark:text-gray-100'
                }`}
              >
                {project.title}
              </span>
            </button>
          )
        })}
      </div>

      {projects.map((project, index) => (
        <div
          key={project.id}
          role="tabpanel"
          id={`project-panel-${project.id}`}
          aria-labelledby={`project-tab-${project.id}`}
          hidden={project.id !== selectedId}
          className="min-w-0 lg:col-start-2"
        >
          <ProjectPanel project={project} eager={index === 0} />
        </div>
      ))}
    </div>
  )
}
