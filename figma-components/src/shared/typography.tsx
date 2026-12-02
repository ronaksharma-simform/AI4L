import type { ReactNode } from 'react'

type Props = { children: ReactNode; className?: string }

/** Small uppercase mono label above a heading (pink on content slides, grey on the contents page). */
export function Eyebrow({ children, className = 'text-accent' }: Props) {
  return (
    <p className={`font-mono text-[17px] font-medium uppercase leading-[1.176] tracking-[-0.34px] ${className}`}>
      {children}
    </p>
  )
}

/** 48px slide heading. Use <br /> where the design breaks the line. */
export function Heading({ children }: Props) {
  return <h2 className="text-[48px] font-normal leading-[1.2] tracking-[-1.44px] text-ink">{children}</h2>
}

/** 20px paragraph. */
export function Body({ children, className = '' }: Props) {
  return <p className={`text-[20px] leading-[1.4] tracking-[-0.2px] text-body ${className}`}>{children}</p>
}

/** Underlined medium-weight link text. */
export function LinkText({ children, className = 'text-ink' }: Props) {
  return <span className={`text-[18px] font-medium leading-[1.333] underline ${className}`}>{children}</span>
}
