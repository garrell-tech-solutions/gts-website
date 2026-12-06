import siteMetadata from '@/data/siteMetadata'
import headerNavLinks from '@/data/headerNavLinks'
import Image from 'next/image'
import Link from './Link'
import MobileNav from './MobileNav'
import SectionContainer from './SectionContainer'
import ThemeSwitch from './ThemeSwitch'
import SearchButton from './SearchButton'

// On a phone the name stacks on two lines, so it fits beside the header's buttons. Below 340px
// even that does not fit, and the logo stands alone.
const TITLE_BREAK = siteMetadata.headerTitle.lastIndexOf(' ')
const TITLE_LEAD = siteMetadata.headerTitle.slice(0, TITLE_BREAK)
const TITLE_LAST = siteMetadata.headerTitle.slice(TITLE_BREAK + 1)

const Header = () => {
  return (
    <header
      className={`bg-primary-900 text-primary-100 [&_a]:outline-gold [&_button]:outline-gold ${siteMetadata.stickyNav ? 'sticky top-0 z-50' : ''}`}
    >
      <SectionContainer wide>
        <div className="flex items-center justify-between gap-4 py-5">
          <Link href="/" aria-label={siteMetadata.headerTitle} className="shrink-0">
            <div className="flex items-center gap-3">
              <Image src="/static/favicons/symbol.png" alt="Logo" width={36} height={36} />
              <div className="hidden font-serif text-[15px] leading-tight font-semibold text-white min-[340px]:block sm:text-xl sm:whitespace-nowrap">
                <span className="block sm:inline">{TITLE_LEAD}</span>{' '}
                <span className="block sm:inline">{TITLE_LAST}</span>
              </div>
            </div>
          </Link>
          <div className="flex min-w-0 items-center gap-x-4 leading-5 xl:gap-x-6">
            <nav
              aria-label="Main"
              className="no-scrollbar hidden max-w-40 items-center gap-x-2 overflow-x-auto sm:flex md:max-w-80 lg:max-w-96 xl:gap-x-5"
            >
              {headerNavLinks
                .filter((link) => !link.mobileOnly)
                .map((link) => (
                  <Link
                    key={link.title}
                    href={link.href}
                    className="text-primary-200 m-1 text-[15px] font-medium hover:text-white"
                  >
                    {link.title}
                  </Link>
                ))}
            </nav>
            <a
              href={`tel:${siteMetadata.phoneE164}`}
              aria-label={`Call ${siteMetadata.phone}`}
              className="flex h-11 w-11 shrink-0 items-center justify-center rounded-sm bg-white/10 font-semibold text-white hover:bg-white/15 xl:h-auto xl:w-auto xl:gap-2 xl:bg-transparent xl:text-[15px] xl:hover:bg-transparent xl:hover:underline"
            >
              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                className="text-primary-200 h-5 w-5 xl:h-[18px] xl:w-[18px]"
                aria-hidden="true"
              >
                <path d="M6.6 10.8c1.4 2.8 3.8 5.2 6.6 6.6l2.2-2.2c.3-.3.7-.4 1-.2 1.1.4 2.3.6 3.6.6.6 0 1 .4 1 1V20c0 .6-.4 1-1 1C10.4 21 3 13.6 3 4.5c0-.6.4-1 1-1h3.4c.6 0 1 .4 1 1 0 1.3.2 2.5.6 3.6.1.3 0 .7-.2 1L6.6 10.8z" />
              </svg>
              <span className="hidden whitespace-nowrap xl:inline">{siteMetadata.phone}</span>
            </a>
            <SearchButton />
            <ThemeSwitch />
            <Link
              href="/#start"
              className="border-gold text-gold hover:bg-gold hover:text-primary-900 hidden shrink-0 rounded-sm border px-4 py-2.5 text-[15px] font-semibold whitespace-nowrap transition-colors duration-200 xl:block"
            >
              Start a project
            </Link>
            <MobileNav />
          </div>
        </div>
      </SectionContainer>
    </header>
  )
}

export default Header
