import { genPageMetadata } from 'app/seo'
import siteMetadata from '@/data/siteMetadata'
import { capabilityStatement as statement } from '@/data/capabilityStatement'
import { OrganizationList, StatRule } from '@/components/SocialProof'
import SectionHeading, { BRAND_INK, EYEBROW, HAIRLINE } from '@/components/SectionHeading'
import PageHero from '@/components/PageHero'
import CalendlyLink from '@/components/CalendlyLink'

export const metadata = genPageMetadata({
  title: 'Capability Statement: Federal Software Delivery, Cloud to Tactical Edge',
  description:
    "Garrell Tech Solutions LLC is a small business that builds custom software and cloud systems, today for the FBI's N-DEx as a subcontractor to Fusion Technology. Core competencies, past performance, NAICS codes, UEI, and CAGE.",
})

const SUBHEADING = 'text-sm font-semibold tracking-wide text-gray-600 uppercase dark:text-gray-400'
const FIELD_LABEL = 'text-xs font-semibold tracking-wide text-gray-600 uppercase dark:text-gray-400'
const CTA =
  'bg-gold text-primary-900 hover:bg-gold/90 block rounded-sm px-5 py-3 text-center font-semibold transition-colors duration-200'
const CARD = `rounded-sm border bg-white dark:bg-gray-950 ${HAIRLINE}`

const companyEngagements = statement.pastPerformance.filter((e) => e.performedBy === 'company')
const principalExperience = statement.pastPerformance.filter((e) => e.performedBy === 'principal')

function HeroContact() {
  return (
    <div className={`w-full shrink-0 p-5 lg:w-auto lg:min-w-[17rem] ${CARD}`}>
      <dl className="space-y-2 text-sm">
        <div className="flex items-baseline gap-3">
          <dt className={`w-12 shrink-0 ${FIELD_LABEL}`}>Email</dt>
          <dd className="min-w-0 break-words">
            <a
              href={`mailto:${siteMetadata.email}`}
              className={`font-semibold hover:underline ${BRAND_INK}`}
            >
              {siteMetadata.email}
            </a>
          </dd>
        </div>
        <div className="flex items-baseline gap-3">
          <dt className={`w-12 shrink-0 ${FIELD_LABEL}`}>Phone</dt>
          <dd>
            <a
              href={`tel:${siteMetadata.phoneE164}`}
              className="font-semibold text-gray-900 hover:underline dark:text-gray-100"
            >
              {siteMetadata.phone}
            </a>
          </dd>
        </div>
      </dl>
      <CalendlyLink className={`${CTA} mt-4 text-sm`}>Book a 30-min call</CalendlyLink>
    </div>
  )
}

function TrackRecord() {
  return (
    <section aria-labelledby="track-record-heading" className="pt-14 sm:pt-20">
      <SectionHeading id="track-record-heading">Track record</SectionHeading>
      <div className="mt-8">
        <StatRule stats={statement.stats} columns={5} />
      </div>
      <p className={`${EYEBROW} mt-10 text-xs text-gray-600 dark:text-gray-400`}>
        Agencies and organizations supported
      </p>
      <div className="mt-5">
        <OrganizationList organizations={statement.supported} layout="row" />
      </div>
    </section>
  )
}

function Overview() {
  return (
    <section aria-labelledby="overview-heading" className="pt-14 sm:pt-20">
      <SectionHeading id="overview-heading">Company overview</SectionHeading>
      <p className="mt-6 max-w-4xl text-lg leading-8 text-gray-700 sm:text-xl sm:leading-9 dark:text-gray-300">
        {statement.overview}
      </p>
    </section>
  )
}

function Competencies() {
  return (
    <section aria-labelledby="competencies-heading" className="pt-14 sm:pt-20">
      <SectionHeading id="competencies-heading">Core competencies</SectionHeading>
      <ul
        className={`mt-6 grid gap-x-10 border-b text-gray-800 sm:grid-cols-2 xl:grid-cols-4 dark:text-gray-200 ${HAIRLINE}`}
      >
        {statement.competencies.map(({ id, text }) => (
          <li key={id} className={`border-t py-3.5 font-medium ${HAIRLINE}`}>
            {text}
          </li>
        ))}
      </ul>
    </section>
  )
}

function Differentiators() {
  return (
    <section aria-labelledby="differentiators-heading" className="pt-14 sm:pt-20">
      <SectionHeading id="differentiators-heading">Differentiators</SectionHeading>
      <ul className="mt-6 grid gap-x-10 sm:grid-cols-2">
        {statement.differentiators.map(({ id, lead, body }) => (
          <li
            key={id}
            className={`border-t py-5 text-[17px] leading-relaxed text-gray-700 dark:text-gray-300 ${HAIRLINE}`}
          >
            <span className="text-primary-900 font-semibold dark:text-gray-100">{lead}</span> {body}
          </li>
        ))}
      </ul>
    </section>
  )
}

function PastPerformance() {
  return (
    <section aria-labelledby="experience-heading" className="pt-14 sm:pt-20">
      <SectionHeading id="experience-heading">Past performance</SectionHeading>

      <h3 className={`${SUBHEADING} mt-8`}>Company engagements</h3>
      <div className="mt-4 grid gap-6 lg:grid-cols-2">
        {companyEngagements.map(({ id, title, meta, body }) => (
          <article key={id} className={`p-6 ${CARD}`}>
            <h4 className="text-primary-900 font-serif text-2xl font-semibold dark:text-gray-100">
              {title}
            </h4>
            <p className="mt-1 text-sm text-gray-600 dark:text-gray-400">{meta}</p>
            <p className="mt-3 text-gray-700 dark:text-gray-300">{body}</p>
          </article>
        ))}
      </div>

      <h3 className={`${SUBHEADING} mt-12`}>Principal&rsquo;s program experience</h3>
      <p className="mt-2 max-w-3xl text-[15px] text-gray-600 italic dark:text-gray-400">
        {statement.principalDisclaimer}
      </p>
      <div className="mt-5 grid gap-x-10 lg:grid-cols-3">
        {principalExperience.map(({ id, title, meta, body }) => (
          <article key={id} className={`border-t py-5 ${HAIRLINE}`}>
            <h4 className="font-semibold text-gray-900 dark:text-gray-100">{title}</h4>
            <p className="mt-0.5 text-sm text-gray-600 dark:text-gray-400">{meta}</p>
            <p className="mt-2.5 text-[15px] text-gray-700 dark:text-gray-300">{body}</p>
          </article>
        ))}
      </div>
    </section>
  )
}

function Technologies() {
  return (
    <section aria-labelledby="tech-heading" className="pt-14 sm:pt-20">
      <SectionHeading id="tech-heading">Core technologies</SectionHeading>
      <dl className="mt-6 grid gap-x-8 gap-y-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5">
        {statement.technologies.map(({ id, label, items }) => (
          <div key={id}>
            <dt className={FIELD_LABEL}>{label}</dt>
            <dd className="mt-1.5 text-gray-800 dark:text-gray-200">{items}</dd>
          </div>
        ))}
      </dl>
    </section>
  )
}

function CompanyDataAndContact() {
  const { contact } = statement

  return (
    <div className="bleed -mb-main-bottom mt-16 grid gap-12 py-16 [--bleed-ground:var(--color-mint)] sm:mt-24 sm:py-20 xl:grid-cols-12 xl:gap-8 dark:[--bleed-ground:var(--color-gray-900)]">
      <section aria-labelledby="company-data-heading" className="xl:col-span-7">
        <SectionHeading id="company-data-heading">Company data</SectionHeading>
        <dl className={`mt-6 border-b ${HAIRLINE}`}>
          {statement.companyData.map(({ id, label, lines }) => (
            <div
              key={id}
              className={`flex flex-col gap-1 border-t py-3 sm:flex-row sm:gap-6 ${HAIRLINE}`}
            >
              <dt className={`pt-0.5 sm:w-44 sm:shrink-0 ${FIELD_LABEL}`}>{label}</dt>
              <dd className="text-gray-900 dark:text-gray-100">
                {lines.map((line) => (
                  <span key={line} className="block">
                    {line}
                  </span>
                ))}
              </dd>
            </div>
          ))}
        </dl>
      </section>

      <section aria-labelledby="contact-heading" className="xl:col-span-4 xl:col-start-9">
        <SectionHeading id="contact-heading">Contact</SectionHeading>
        <div
          className={`mt-6 p-6 shadow-[0_24px_48px_-32px_rgb(3_51_4/0.35)] sm:p-8 dark:shadow-none ${CARD}`}
        >
          <p className="text-primary-900 font-serif text-2xl font-semibold dark:text-gray-100">
            {contact.name}
          </p>
          <p className="mt-0.5 text-gray-700 dark:text-gray-300">{contact.title}</p>
          <dl className={`mt-5 space-y-3 border-t pt-5 ${HAIRLINE}`}>
            <div>
              <dt className={FIELD_LABEL}>Email</dt>
              <dd>
                <a
                  href={`mailto:${siteMetadata.email}`}
                  className={`font-semibold underline ${BRAND_INK}`}
                >
                  {siteMetadata.email}
                </a>
              </dd>
            </div>
            <div>
              <dt className={FIELD_LABEL}>Phone</dt>
              <dd>
                <a
                  href={`tel:${siteMetadata.phoneE164}`}
                  className={`font-semibold underline ${BRAND_INK}`}
                >
                  {siteMetadata.phone}
                </a>
              </dd>
            </div>
            <div>
              <dt className={FIELD_LABEL}>Location</dt>
              <dd className="text-gray-900 dark:text-gray-100">{contact.location}</dd>
            </div>
            <div>
              <dt className={FIELD_LABEL}>Web</dt>
              <dd>
                <a href={siteMetadata.siteUrl} className={`font-semibold underline ${BRAND_INK}`}>
                  {contact.web}
                </a>
              </dd>
            </div>
          </dl>
          <CalendlyLink className={`${CTA} mt-6`}>Book a 30-minute call</CalendlyLink>
        </div>
      </section>
    </div>
  )
}

export default function CapabilityStatementPage() {
  return (
    <div className="xl:mx-[-4rem] xl:w-[calc(100%+8rem)]">
      <PageHero
        eyebrow="Capability statement · Federal software delivery"
        title={statement.legalName}
        headingId="hero-heading"
        lead={statement.tagline}
        aside={<HeroContact />}
      />
      <TrackRecord />
      <Overview />
      <Competencies />
      <Differentiators />
      <PastPerformance />
      <Technologies />
      <CompanyDataAndContact />
    </div>
  )
}
