import Image from '@/components/Image'
import { BRAND_INK, HAIRLINE } from './SectionHeading'

export type Stat = { value: string; suffix?: string; label: string }

// Four stats sit two across, then four across at desktop. Five sit two across with the last
// one full width, then three over two, then five across.
const STAT_LAYOUTS = {
  4: {
    grid: 'xl:grid-cols-4',
    cell: '',
    figure: 'text-5xl sm:text-[4.25rem]',
  },
  5: {
    grid: 'sm:grid-cols-6 xl:grid-cols-5',
    cell: 'last:col-span-2 sm:col-span-2 xl:col-span-1 sm:[&:nth-child(n+4)]:col-span-3 xl:[&:nth-child(n+4)]:col-span-1',
    figure: 'text-4xl sm:text-5xl',
  },
}

export function StatRule({ stats, columns }: { stats: Stat[]; columns: 4 | 5 }) {
  const layout = STAT_LAYOUTS[columns]

  return (
    <dl
      className={`border-t-primary-900 dark:border-t-primary-300 bg-primary-900/15 grid grid-cols-2 gap-px border-t-2 border-b dark:bg-white/15 ${HAIRLINE} ${layout.grid}`}
    >
      {stats.map((stat) => (
        <div
          key={stat.label}
          className={`flex flex-col-reverse justify-end gap-2.5 bg-[var(--page-ground)] px-4 py-7 sm:px-6 sm:py-8 ${layout.cell}`}
        >
          <dt className="text-sm leading-snug text-gray-600 sm:text-[15px] dark:text-gray-400">
            {stat.label}
          </dt>
          <dd
            className={`font-serif leading-none font-semibold tracking-tight ${layout.figure} ${BRAND_INK}`}
          >
            {stat.value}
            {stat.suffix && <span className="text-gold-ink dark:text-gold">{stat.suffix}</span>}
          </dd>
        </div>
      ))}
    </dl>
  )
}

export type Organization = { name: string; logo?: string }

function OrganizationMark({ logo, size }: { logo?: string; size: number }) {
  if (logo) {
    return (
      <Image src={logo} alt="" width={size} height={size} style={{ width: size, height: size }} />
    )
  }
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.3"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      style={{ width: size, height: size }}
      className="shrink-0 text-gray-600 dark:text-gray-400"
    >
      <path d="M3.75 21h16.5M4.5 3h15M5.25 3v18m13.5-18v18M9 6.75h1.5m-1.5 3h1.5m-1.5 3h1.5m3-6H15m-1.5 3H15m-1.5 3H15M9 21v-3.375c0-.621.504-1.125 1.125-1.125h3.75c.621 0 1.125.504 1.125 1.125V21" />
    </svg>
  )
}

// "wall" centers each mark over its name; "row" sets them side by side under a left-aligned heading.
export function OrganizationList({
  organizations,
  layout,
}: {
  organizations: Organization[]
  layout: 'wall' | 'row'
}) {
  const wall = layout === 'wall'

  return (
    <ul
      className={`flex flex-wrap font-serif text-[17px] leading-snug text-gray-900 dark:text-gray-100 ${wall ? 'justify-center gap-x-10 gap-y-8 text-center sm:gap-x-16' : 'gap-x-12 gap-y-5'}`}
    >
      {organizations.map(({ name, logo }) => (
        <li
          key={name}
          className={`flex items-center gap-3 ${wall ? 'max-w-32 flex-col sm:max-w-none' : ''}`}
        >
          <OrganizationMark logo={logo} size={wall ? 44 : 36} />
          {name}
        </li>
      ))}
    </ul>
  )
}
