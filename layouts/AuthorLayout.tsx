import { ReactNode } from 'react'
import type { Authors } from 'contentlayer/generated'
import Image from '@/components/Image'
import Link from '@/components/Link'
import CalendlyLink from '@/components/CalendlyLink'
import PageHero from '@/components/PageHero'
import SectionHeading, { BRAND_INK, HAIRLINE } from '@/components/SectionHeading'

interface Props {
  children: ReactNode
  content: Omit<Authors, '_id' | '_raw' | 'body'>
}

const CONTACT_LINK = `font-semibold underline ${BRAND_INK}`

export default function AuthorLayout({ children, content }: Props) {
  const { name, avatar, occupation, company, email, linkedin, github } = content
  const profiles = [
    { label: 'LinkedIn', href: linkedin },
    { label: 'GitHub', href: github },
  ].filter((profile): profile is { label: string; href: string } => Boolean(profile.href))

  return (
    <div className="xl:mx-[-4rem] xl:w-[calc(100%+8rem)]">
      <PageHero
        eyebrow="About"
        title={name}
        headingId="about-heading"
        lead={[occupation, company].filter(Boolean).join(', ')}
        aside={
          avatar && (
            <Image
              src={avatar}
              alt={name}
              width={160}
              height={160}
              className="h-32 w-32 shrink-0 rounded-full object-cover ring-1 ring-white/25 sm:h-40 sm:w-40"
            />
          )
        }
      />
      <div className="grid gap-12 pt-12 sm:pt-16 xl:grid-cols-12 xl:gap-8">
        <div className="prose prose-lg dark:prose-invert max-w-none xl:col-span-7">{children}</div>
        <aside className="xl:col-span-4 xl:col-start-9">
          <div
            className={`flex flex-col gap-5 rounded-sm border bg-white p-6 sm:p-8 dark:bg-gray-950 ${HAIRLINE}`}
          >
            <SectionHeading>Get in touch</SectionHeading>
            <ul className="flex flex-col gap-2.5">
              {email && (
                <li>
                  <a href={`mailto:${email}`} className={CONTACT_LINK}>
                    {email}
                  </a>
                </li>
              )}
              {profiles.map(({ label, href }) => (
                <li key={label}>
                  <a href={href} target="_blank" rel="noopener noreferrer" className={CONTACT_LINK}>
                    {label}
                  </a>
                </li>
              ))}
            </ul>
            <CalendlyLink className="bg-gold text-primary-900 hover:bg-gold/90 block rounded-sm px-5 py-3 text-center font-semibold transition-colors duration-200">
              Book a 30-min scoping call
            </CalendlyLink>
            <p className={`border-t pt-5 text-[15px] text-gray-700 dark:text-gray-300 ${HAIRLINE}`}>
              Buying for an agency or a prime?{' '}
              <Link href="/capability-statement" className={CONTACT_LINK}>
                Read the capability statement
              </Link>
              .
            </p>
          </div>
        </aside>
      </div>
    </div>
  )
}
