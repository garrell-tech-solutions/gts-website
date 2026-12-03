import { ReactNode } from 'react'

interface Props {
  children: ReactNode
  // The header and footer run wider than page content at desktop widths.
  wide?: boolean
}

export default function SectionContainer({ children, wide = false }: Props) {
  return (
    <div
      className={`mx-auto max-w-3xl px-4 sm:px-6 xl:px-0 ${wide ? 'xl:max-w-6xl' : 'xl:max-w-5xl'}`}
    >
      {children}
    </div>
  )
}
