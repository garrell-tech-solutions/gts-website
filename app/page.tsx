import { genPageMetadata } from 'app/seo'
import Image from '@/components/Image'
import BeforeAfter from '@/components/BeforeAfter'
import LeadForm from '@/components/LeadForm'
import CalendlyLink from '@/components/CalendlyLink'
import SectionHeading, { BRAND_INK, EYEBROW, HAIRLINE } from '@/components/SectionHeading'
import { OrganizationList, StatRule, type Stat } from '@/components/SocialProof'
import { capabilityStatement } from '@/data/capabilityStatement'
import siteMetadata from '@/data/siteMetadata'

export const metadata = genPageMetadata({
  title: 'Custom Software and Fractional CTO Services',
  description:
    'Garrell Tech Solutions turns business requirements into working software, with technical leadership when you need it and no full-time CTO hire.',
})

const jsonLd = {
  '@context': 'https://schema.org',
  '@type': 'Organization',
  name: 'Garrell Tech Solutions LLC',
  url: 'https://garrellts.com',
  logo: 'https://garrellts.com/static/images/gts-logo-full-color.png',
  foundingDate: '2024-10',
  description: siteMetadata.summary,
  email: siteMetadata.email,
  telephone: siteMetadata.phoneE164,
  address: {
    '@type': 'PostalAddress',
    addressLocality: 'Coral Springs',
    addressRegion: 'FL',
    postalCode: '33065',
    addressCountry: 'US',
  },
  founder: {
    '@type': 'Person',
    name: 'Jeremy Garrell',
  },
  sameAs: ['https://www.linkedin.com/company/107989162/'],
}

const HOME_STATS: Stat[] = [
  { value: '150', suffix: '+', label: 'Business customers on Callpurity' },
  { value: '1M', suffix: '+', label: 'Phone numbers managed across 50 states' },
  { value: '7', label: 'Person team led as fractional CTO' },
  { value: '10', suffix: '+', label: 'Years of federal software delivery' },
]

// The homepage names the program where the capability statement names the agency.
const HOME_ORGANIZATION_NAMES: Record<string, string> = { fbi: 'FBI (N-DEx)' }

const DELIVERED_FOR = capabilityStatement.supported.map((organization) => ({
  ...organization,
  name: HOME_ORGANIZATION_NAMES[organization.id] ?? organization.name,
}))

// Author avatar with the background removed. A higher-resolution cut-out would sharpen the card.
const HEADSHOT = { src: '/static/images/jeremy-cutout.png', width: 255, height: 201 }

function Hero() {
  return (
    <section aria-labelledby="hero-heading" className="hero-ground bleed text-center">
      <div className="h-px bg-white/15" />
      <p className={`${EYEBROW} text-primary-300 pt-14 sm:pt-20`}>
        Custom software and fractional CTO services
      </p>
      <div className="bg-gold mx-auto mt-3.5 h-px w-12" />
      <h1
        id="hero-heading"
        className="mx-auto mt-6 text-4xl leading-[1.08] font-semibold tracking-tight text-balance text-white sm:text-[2.75rem] md:text-[3.25rem] xl:text-7xl"
      >
        <span className="block">Your business requirements,</span>
        <span className="text-gold block font-medium italic">shipped as working software.</span>
      </h1>
      <p className="text-primary-200 mx-auto mt-6 max-w-xl text-lg text-balance sm:text-xl">
        I scope it, build it, and lead the technical side. No full-time CTO required.
      </p>
      <CalendlyLink className="bg-gold text-primary-900 hover:bg-gold/90 outline-gold mt-9 block rounded-sm px-8 py-[18px] text-lg font-semibold transition-colors duration-200 sm:inline-block">
        Book a 30-min scoping call
      </CalendlyLink>
      <p className="mt-4 text-[15px]">
        <a
          href={`tel:${siteMetadata.phoneE164}`}
          className="text-primary-200 outline-gold underline hover:text-white"
        >
          or call {siteMetadata.phone}
        </a>
      </p>
      <BeforeAfter />
    </section>
  )
}

function TrackRecord() {
  return (
    <section aria-labelledby="track-record-heading" className="pt-16 sm:pt-24">
      <SectionHeading id="track-record-heading" align="center">
        Track record
      </SectionHeading>
      <div className="mt-10">
        <StatRule stats={HOME_STATS} columns={4} />
      </div>
      <div className="mt-12 flex flex-col items-center gap-7 sm:mt-14">
        <p className={`${EYEBROW} text-xs text-gray-600 dark:text-gray-400`}>Delivered for</p>
        <OrganizationList organizations={DELIVERED_FOR} layout="wall" />
      </div>
    </section>
  )
}

function StartProject() {
  return (
    <section
      id="start"
      aria-labelledby="start-heading"
      className="bleed mt-16 grid scroll-mt-8 grid-cols-1 gap-10 py-16 [--bleed-ground:var(--color-mint)] sm:mt-24 sm:py-22 xl:grid-cols-12 xl:gap-8 dark:[--bleed-ground:var(--color-gray-900)]"
    >
      <div className="flex flex-col gap-6 xl:col-span-5">
        <SectionHeading as="p">Start a project</SectionHeading>
        <h2
          id="start-heading"
          className="text-primary-900 font-serif text-4xl leading-[1.1] font-semibold tracking-tight sm:text-[2.875rem] dark:text-gray-100"
        >
          Tell me what you need built.
        </h2>
        <p className="text-lg leading-relaxed text-gray-700 dark:text-gray-300">
          I read every message myself and reply with next steps, or a straight answer if I&rsquo;m
          not the right fit.
        </p>
        <div className="flex items-center gap-4.5 pt-2">
          <div
            className={`h-19 w-19 shrink-0 overflow-hidden rounded-full border bg-white dark:bg-gray-800 ${HAIRLINE}`}
          >
            <Image
              src={HEADSHOT.src}
              alt="Jeremy Garrell"
              width={HEADSHOT.width}
              height={HEADSHOT.height}
              className="h-full w-full object-cover object-top pt-1.5"
            />
          </div>
          <div>
            <p className="text-primary-900 font-serif text-xl font-semibold dark:text-gray-100">
              Jeremy Garrell
            </p>
            <p className="mt-0.5 text-[15px] leading-snug text-gray-700 dark:text-gray-300">
              Founder and principal engineer. You&rsquo;ll talk with me directly.
            </p>
          </div>
        </div>
        <div className={`mt-2 flex flex-col gap-1.5 border-t pt-6 ${HAIRLINE}`}>
          <p className={`${EYEBROW} text-xs text-gray-700 dark:text-gray-400`}>Rather talk now?</p>
          <a
            href={`tel:${siteMetadata.phoneE164}`}
            className="text-primary-900 font-serif text-3xl font-semibold hover:underline dark:text-gray-100"
          >
            {siteMetadata.phone}
          </a>
          <a
            href={`mailto:${siteMetadata.email}`}
            className={`text-lg font-semibold underline ${BRAND_INK}`}
          >
            {siteMetadata.email}
          </a>
        </div>
      </div>
      <div className="xl:col-span-6 xl:col-start-7">
        <LeadForm />
      </div>
    </section>
  )
}

export default function HomePage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      {/* The hero and the closing band paint their own ground up to the header and footer. */}
      <div className="-mt-main-top -mb-main-bottom xl:mx-[-4rem] xl:w-[calc(100%+8rem)]">
        <Hero />
        <TrackRecord />
        <StartProject />
      </div>
    </>
  )
}
