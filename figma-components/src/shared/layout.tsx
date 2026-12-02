import type { ReactNode } from 'react'
import brandLockup from '../assets/brand-lockup.svg'
import tileGrid from '../assets/tile-grid.png'

/** Fixed 1600x900 slide canvas used by every frame. */
export function FrameCanvas({ children, className = 'bg-canvas' }: { children: ReactNode; className?: string }) {
  return (
    <div className={`relative h-[900px] w-[1600px] shrink-0 overflow-hidden font-sans ${className}`}>{children}</div>
  )
}

/** Rasterised product mock-up on the right of content slides. */
export function ProductShot({ src, alt }: { src: string; alt: string }) {
  return (
    <img
      src={src}
      alt={alt}
      className="absolute bottom-0 right-0 h-[900px] w-[923px] max-w-none bg-shot object-cover"
    />
  )
}

type ContentFrameProps = {
  shot: string
  shotAlt: string
  /** Top block of the left column (icon, eyebrow, heading, body, links). */
  top: ReactNode
  /** Optional bottom block (features list or callout card). */
  bottom?: ReactNode
  /** Extra absolutely positioned elements drawn above the product shot. */
  children?: ReactNode
}

/** Split layout: 677px text column on the left, 923px product shot on the right. */
export function ContentFrame({ shot, shotAlt, top, bottom, children }: ContentFrameProps) {
  return (
    <FrameCanvas>
      <div className="absolute left-0 top-0 flex h-[900px] w-[677px] flex-col items-start justify-between gap-[10px] overflow-hidden p-16">
        <div className="flex w-full flex-col items-start gap-6">{top}</div>
        {bottom}
      </div>
      <ProductShot src={shot} alt={shotAlt} />
      {children}
    </FrameCanvas>
  )
}

/** Dark section divider with the tiled grid background and the Relume lockup at the bottom. */
export function SectionDivider({ children }: { children: ReactNode }) {
  return (
    <FrameCanvas className="bg-ink">
      <div
        aria-hidden
        className="absolute inset-0"
        style={{ backgroundImage: `url(${tileGrid})`, backgroundSize: '180px 180px' }}
      />
      <div className="absolute inset-0 flex flex-col items-start justify-between p-16">
        <h1 className="text-[124px] font-normal leading-none tracking-[-2.48px] text-white">{children}</h1>
        <img src={brandLockup} alt="Relume" className="h-[52px] w-[200px] object-contain object-left" />
      </div>
    </FrameCanvas>
  )
}
