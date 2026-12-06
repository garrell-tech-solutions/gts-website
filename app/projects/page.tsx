import projectsData from '@/data/projectsData'
import PageHero from '@/components/PageHero'
import ProjectShowcase from '@/components/ProjectShowcase'
import { genPageMetadata } from 'app/seo'

export const metadata = genPageMetadata({
  title: 'Projects',
  description:
    'Products built and client software delivered by Garrell Tech Solutions: CurbCensus, Plaza Promo, Splitbench, the Callpurity Dashboard, and the ACA Client Tracker.',
})

export default function Projects() {
  return (
    <div className="xl:mx-[-4rem] xl:w-[calc(100%+8rem)]">
      <PageHero
        eyebrow="Projects"
        title="Pick a project. Look around."
        headingId="projects-heading"
        lead="Products I built and software I delivered for clients, with screenshots of each."
      />
      <ProjectShowcase projects={projectsData} />
    </div>
  )
}
