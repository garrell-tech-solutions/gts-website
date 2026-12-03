import type { ReactNode } from 'react'

export const EYEBROW = 'text-[13px] font-semibold tracking-[0.2em] uppercase'
export const BRAND_INK = 'text-primary-800 dark:text-primary-300'
export const HAIRLINE = 'border-primary-900/15 dark:border-white/15'

interface Props {
  children: ReactNode
  id?: string
  align?: 'left' | 'center'
  as?: 'h2' | 'p'
}

export default function SectionHeading({ children, id, align = 'left', as: Tag = 'h2' }: Props) {
  return (
    <div className={`flex flex-col gap-3.5 ${align === 'center' ? 'items-center' : 'items-start'}`}>
      <Tag id={id} className={`${EYEBROW} ${BRAND_INK}`}>
        {children}
      </Tag>
      <div className="bg-gold h-px w-12" />
    </div>
  )
}
