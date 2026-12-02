import type { ReactNode } from 'react'
import brandIcon from '../assets/brand-icon.svg'

/** 32px pink Relume mark at the top of content slides. */
export function BrandIcon() {
  return <img src={brandIcon} alt="Relume" className="size-8 shrink-0" />
}

/** Icon + title + description row used in the feature lists. */
export function Pillar({
  icon,
  title,
  badge,
  children,
}: {
  icon: string
  title: string
  badge?: string
  children: ReactNode
}) {
  return (
    <div className="relative flex items-start gap-2">
      <div className="flex size-[26px] shrink-0 items-center justify-center rounded-md border border-hairline p-1">
        <img src={icon} alt="" className="size-4" />
      </div>
      <div className="flex flex-col gap-1">
        <p className="text-[18px] font-medium leading-[1.333] text-ink">{title}</p>
        <p className="text-[16px] leading-[1.5] text-muted">{children}</p>
      </div>
      {badge && (
        <span className="absolute left-[202px] top-0.5 flex h-5 items-center rounded bg-[#ffaaff] px-1.5 font-mono text-[11px] font-medium uppercase leading-[1.636] tracking-[-0.22px] text-ink">
          {badge}
        </span>
      )}
    </div>
  )
}

/** Bottom block of a content slide: a column of Pillars, aligned to the bottom. */
export function Features({ children }: { children: ReactNode }) {
  return (
    <div className="flex h-[332px] w-full flex-col justify-end">
      <div className="flex flex-col justify-center gap-4">{children}</div>
    </div>
  )
}

/** Rounded callout card at the bottom of a content slide. */
export function Callout({ title, children }: { title: string; children: ReactNode }) {
  return (
    <div className="flex w-full flex-col justify-end gap-2 rounded-xl border border-hairline bg-canvas p-8">
      <p className="text-[24px] leading-[1.4] tracking-[-0.48px] text-ink">{title}</p>
      <p className="text-[20px] leading-[1.4] tracking-[-0.2px] text-body">{children}</p>
    </div>
  )
}

/** Icon + underlined link row used in resource lists. */
export function ResourceLink({
  icon,
  children,
  align = 'items-start',
}: {
  icon: string
  children: ReactNode
  align?: 'items-start' | 'items-center'
}) {
  return (
    <div className={`flex w-[368px] gap-2 ${align}`}>
      <img src={icon} alt="" className="h-[26px] w-6 shrink-0" />
      <span className="text-[18px] font-medium leading-[1.333] text-link underline">{children}</span>
    </div>
  )
}

/** Wraps a single link with the vertical padding the design uses. */
export function LinkRow({ children }: { children: ReactNode }) {
  return <div className="flex items-end justify-center gap-[10px] py-2">{children}</div>
}

/** List of links separated by 16px, with the 8px top padding from the design. */
export function LinkList({ children }: { children: ReactNode }) {
  return <div className="flex w-[368px] flex-col gap-4 pt-2">{children}</div>
}

/** Numbered instruction block ("Instructions" + steps) used on the Getting Started step slides. */
export function Instructions({ children }: { children: ReactNode }) {
  return (
    <div className="flex w-[450px] flex-col gap-3">
      <p className="text-[20px] leading-[1.4] tracking-[-0.2px] text-ink">Instructions</p>
      <div className="flex flex-col gap-2 text-[18px] leading-[1.333] text-body">{children}</div>
    </div>
  )
}
