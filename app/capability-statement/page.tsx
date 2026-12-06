import { genPageMetadata } from 'app/seo'
import siteMetadata from '@/data/siteMetadata'
import { capabilityStatement as statement } from '@/data/capabilityStatement'
import SectionHeading, { BRAND_INK, HAIRLINE } from '@/components/SectionHeading'
import PageHero from '@/components/PageHero'
import CalendlyLink from '@/components/CalendlyLink'

export const metadata = genPageMetadata({
  title: 'Capability Statement: Federal Software Delivery, Cloud to Tactical Edge',
  description:
    "Garrell Tech Solutions LLC is a small business that builds custom software and cloud systems, today for the FBI's N-DEx as a subcontractor to Fusion Technology. Core competencies, past performance, NAICS codes, UEI, and CAGE.",
})

const SUBHEADING = 'text-xs font-semibold tracking-wide text-gray-600 uppercase dark:text-gray-400'
const FIELD_LABEL = SUBHEADING
const GOLD_BUTTON =
  'bg-gold text-primary-900 hover:bg-gold/90 flex min-h-12 items-center justify-center rounded-sm px-6 font-semibold transition-colors duration-200'
const OUTLINE_BUTTON =
  'border-gold hover:bg-gold/10 flex min-h-12 items-center justify-center rounded-sm border px-6 font-semibold text-white transition-colors duration-200'
const CARD = `border bg-white dark:bg-gray-950 ${HAIRLINE}`
const CARD_TITLE = 'font-serif font-semibold text-primary-900 dark:text-gray-100'
const BODY = 'text-gray-700 dark:text-gray-300'

const companyEngagements = statement.pastPerformance.filter((e) => e.performedBy === 'company')
const principalExperience = statement.pastPerformance.filter((e) => e.performedBy === 'principal')
const companyDataWithoutLegalName = statement.companyData.filter(({ id }) => id !== 'legal-entity')
const HIGHLIGHTED_DIFFERENTIATOR_ID = 'risk'

function capitalizeFirst(text: string) {
  return text.charAt(0).toUpperCase() + text.slice(1)
}

// The public edition rendered by govcon (`statement render --public`), which leaves out the
// estimated contract values the official statement prints. Its README says how to refresh it.
const STATEMENT_PDF = '/static/capability-statement/garrell-tech-solutions-capability-statement.pdf'

function HeroActions() {
  return (
    <div className="flex shrink-0 flex-wrap gap-3 lg:w-72 lg:flex-col">
      <a href={STATEMENT_PDF} download className={`${GOLD_BUTTON} gap-2.5`}>
        <svg
          aria-hidden="true"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          className="size-[18px]"
        >
          <path d="M12 3v12M7 10l5 5 5-5M5 21h14" />
        </svg>
        Download PDF
      </a>
      <CalendlyLink className={OUTLINE_BUTTON}>Book a 30-min call</CalendlyLink>
    </div>
  )
}

function HeroStats() {
  return (
    <dl className="-mx-4 grid grid-cols-2 gap-px border-t border-white/15 bg-white/15 sm:-mx-6 sm:grid-cols-6 xl:grid-cols-5">
      {statement.stats.map((stat) => (
        <div
          key={stat.id}
          className="bg-primary-900 flex flex-col-reverse justify-end gap-2 px-4 py-6 last:col-span-2 sm:col-span-2 sm:px-6 xl:col-span-1 sm:[&:nth-child(n+4)]:col-span-3 xl:[&:nth-child(n+4)]:col-span-1"
        >
          <dt className="text-primary-300 text-sm leading-snug">{stat.label}</dt>
          <dd className="font-serif text-4xl leading-none font-semibold tracking-tight text-white">
            {stat.value}
            {stat.suffix && <span className="text-gold">{stat.suffix}</span>}
          </dd>
        </div>
      ))}
    </dl>
  )
}

function CompanyData() {
  return (
    <section
      aria-labelledby="company-data-heading"
      className={`border-t-gold dark:border-t-gold border-t-[3px] p-5 ${CARD}`}
    >
      <SectionHeading id="company-data-heading">Company data</SectionHeading>
      <dl className="mt-4">
        {companyDataWithoutLegalName.map(({ id, label, lines }) => (
          <div key={id} className={`border-t py-2 first:border-t-0 first:pt-0 ${HAIRLINE}`}>
            <dt className={FIELD_LABEL}>{label}</dt>
            <dd className="mt-0.5 text-sm text-gray-900 dark:text-gray-100">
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
  )
}

function PointOfContact() {
  const { contact } = statement

  return (
    <section aria-labelledby="contact-heading" className="bg-mint p-5 dark:bg-gray-900">
      <SectionHeading id="contact-heading">Point of contact</SectionHeading>
      <p className="text-primary-900 mt-4 font-serif text-xl font-semibold dark:text-gray-100">
        {contact.name}
      </p>
      <p className={`text-sm ${BODY}`}>{contact.title}</p>
      <ul className="mt-3 space-y-0.5 text-sm">
        <li>
          <a
            href={`mailto:${siteMetadata.email}`}
            className={`font-semibold underline ${BRAND_INK}`}
          >
            {siteMetadata.email}
          </a>
        </li>
        <li>
          <a
            href={`tel:${siteMetadata.phoneE164}`}
            className={`font-semibold underline ${BRAND_INK}`}
          >
            {siteMetadata.phone}
          </a>
        </li>
        <li className={BODY}>{contact.location}</li>
      </ul>
    </section>
  )
}

function Overview() {
  return (
    <section aria-labelledby="overview-heading">
      <SectionHeading id="overview-heading">Company overview</SectionHeading>
      <p className={`mt-6 text-lg leading-8 ${BODY}`}>{statement.overview}</p>
    </section>
  )
}

function PastPerformance() {
  return (
    <section aria-labelledby="past-performance-heading">
      <SectionHeading id="past-performance-heading">Past performance</SectionHeading>

      <h3 className={`${SUBHEADING} mt-8`}>Contracted through {statement.legalName}</h3>
      <div className="mt-4 grid gap-5 md:grid-cols-2">
        {companyEngagements.map(({ id, title, meta, body }) => (
          <article key={id} className={`p-6 ${CARD}`}>
            <h4 className={`text-2xl ${CARD_TITLE}`}>{title}</h4>
            <p className="text-gold-ink dark:text-gold mt-1 text-sm font-semibold">{meta}</p>
            <p className={`mt-3 ${BODY}`}>{body}</p>
          </article>
        ))}
      </div>

      <h3 className={`${SUBHEADING} mt-12`}>Principal&rsquo;s program experience</h3>
      <p className="mt-2 text-[15px] text-gray-600 italic dark:text-gray-400">
        {statement.principalDisclaimer}
      </p>
      <div className={`mt-4 border-b ${HAIRLINE}`}>
        {principalExperience.map(({ id, title, meta, body }) => (
          <article
            key={id}
            className={`grid gap-x-8 gap-y-2 border-t py-5 sm:grid-cols-[13rem_minmax(0,1fr)] ${HAIRLINE}`}
          >
            <div>
              <h4 className="font-semibold text-gray-900 dark:text-gray-100">{title}</h4>
              <p className="mt-1 text-sm text-gray-600 dark:text-gray-400">{meta}</p>
            </div>
            <p className={`text-[15px] leading-relaxed ${BODY}`}>{body}</p>
          </article>
        ))}
      </div>
    </section>
  )
}

function Competencies() {
  return (
    <section aria-labelledby="competencies-heading">
      <SectionHeading id="competencies-heading">Core competencies</SectionHeading>
      <ul
        className={`mt-6 grid gap-x-8 border-b font-medium text-gray-800 sm:grid-cols-2 dark:text-gray-200 ${HAIRLINE}`}
      >
        {statement.competencies.map(({ id, text }) => (
          <li key={id} className={`border-t py-3 ${HAIRLINE}`}>
            {text}
          </li>
        ))}
      </ul>
    </section>
  )
}

function Differentiators() {
  return (
    <section aria-labelledby="differentiators-heading">
      <SectionHeading id="differentiators-heading">Differentiators</SectionHeading>
      <ul className="mt-6 grid gap-5 sm:grid-cols-2">
        {statement.differentiators.map(({ id, lead, body }) =>
          id === HIGHLIGHTED_DIFFERENTIATOR_ID ? (
            <li key={id} className="bg-primary-900 text-primary-100 order-first p-6">
              <p className="font-serif text-xl font-semibold text-white">
                {lead.replace(/:$/, '')}
              </p>
              <p className="mt-2 text-[15px] leading-relaxed">{capitalizeFirst(body)}</p>
            </li>
          ) : (
            <li key={id} className={`p-6 ${CARD}`}>
              <p className={`text-xl ${CARD_TITLE}`}>{lead.replace(/:$/, '')}</p>
              <p className={`mt-2 text-[15px] leading-relaxed ${BODY}`}>{capitalizeFirst(body)}</p>
            </li>
          )
        )}
      </ul>
    </section>
  )
}

function Technologies() {
  return (
    <section aria-labelledby="technologies-heading">
      <SectionHeading id="technologies-heading">Core technologies</SectionHeading>
      <dl className={`mt-6 border-b ${HAIRLINE}`}>
        {statement.technologies.map(({ id, label, items }) => (
          <div
            key={id}
            className={`grid gap-x-6 gap-y-1 border-t py-3 sm:grid-cols-[13rem_minmax(0,1fr)] ${HAIRLINE}`}
          >
            <dt className={`pt-0.5 ${FIELD_LABEL}`}>{label}</dt>
            <dd className="text-gray-800 dark:text-gray-200">{items}</dd>
          </div>
        ))}
      </dl>
    </section>
  )
}

// The sidebar scrolls on its own when it is taller than the window, so a sticky sidebar
// never strands the point of contact below the fold.
export default function CapabilityStatementPage() {
  return (
    <div className="xl:mx-[-4rem] xl:w-[calc(100%+8rem)]">
      <PageHero
        eyebrow="Capability statement · Small business"
        title={statement.legalName}
        headingId="hero-heading"
        lead={statement.tagline}
        aside={<HeroActions />}
      >
        <HeroStats />
      </PageHero>
      <div className="grid gap-12 pt-12 sm:pt-16 lg:grid-cols-[20rem_minmax(0,1fr)] lg:items-start">
        <aside
          aria-label="Company data and point of contact"
          className="flex flex-col gap-4 lg:sticky lg:top-6 lg:max-h-[calc(100vh-3rem)] lg:overflow-y-auto"
        >
          <CompanyData />
          <PointOfContact />
        </aside>
        <div className="flex min-w-0 flex-col gap-14 sm:gap-16">
          <Overview />
          <PastPerformance />
          <Competencies />
          <Differentiators />
          <Technologies />
        </div>
      </div>
    </div>
  )
}
