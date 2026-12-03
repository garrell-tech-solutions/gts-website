import Image from 'next/image'
import Link from './Link'
import SectionContainer from './SectionContainer'
import siteMetadata from '@/data/siteMetadata'
import headerNavLinks from '@/data/headerNavLinks'

const FOOTER_LINK = 'text-primary-200 py-1.5 hover:text-white hover:underline'

export default function Footer() {
  return (
    <footer className="bg-primary-900 text-primary-200 [&_a]:outline-gold">
      <SectionContainer wide>
        <div className="flex flex-col gap-10 pt-14 pb-10 sm:flex-row sm:flex-wrap sm:justify-between">
          <div className="flex max-w-sm flex-col gap-3.5">
            <Link href="/" className="flex items-center gap-3">
              <Image src="/static/favicons/symbol.png" alt="" width={32} height={32} />
              <span className="font-serif text-xl font-semibold text-white">
                {siteMetadata.headerTitle}
              </span>
            </Link>
            <p className="text-sm leading-relaxed">{siteMetadata.summary}</p>
          </div>
          <nav aria-label="Footer" className="flex flex-col text-sm font-medium">
            {headerNavLinks.map((link) => (
              <Link key={link.title} href={link.href} className={FOOTER_LINK}>
                {link.title}
              </Link>
            ))}
          </nav>
          <div className="flex flex-col text-sm font-medium">
            <a href={`mailto:${siteMetadata.email}`} className={FOOTER_LINK}>
              {siteMetadata.email}
            </a>
            <a href={`tel:${siteMetadata.phoneE164}`} className={FOOTER_LINK}>
              {siteMetadata.phone}
            </a>
            <a
              href={siteMetadata.github}
              target="_blank"
              rel="noopener noreferrer"
              className={FOOTER_LINK}
            >
              GitHub
            </a>
            <a
              href={siteMetadata.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className={FOOTER_LINK}
            >
              LinkedIn
            </a>
          </div>
        </div>
        <div className="text-primary-300 flex flex-wrap justify-between gap-x-6 gap-y-2 border-t border-white/15 pt-5 pb-8 text-[13px]">
          <span>{`© ${new Date().getFullYear()} ${siteMetadata.headerTitle} LLC`}</span>
          <a
            href={siteMetadata.siteRepo}
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-white hover:underline"
          >
            Site source
          </a>
        </div>
      </SectionContainer>
    </footer>
  )
}
