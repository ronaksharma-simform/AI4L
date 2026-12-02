import iconFigma from '../assets/icon-2-1-figma.svg'
import iconRelume from '../assets/icon-2-1-relume.svg'
import shot from '../assets/shot-2-1.png'
import { BrandIcon, Callout, LinkRow } from '../shared/blocks'
import { ContentFrame } from '../shared/layout'
import { Eyebrow, Heading } from '../shared/typography'

type SourceProps = { icon: string; title: string; link: string; children: string }

function Source({ icon, title, link, children }: SourceProps) {
  return (
    <div className="flex w-[549px] items-start gap-2">
      <div className="flex size-8 shrink-0 items-center justify-center rounded-[7.385px] border-[1.231px] border-hairline p-[4.923px]">
        <img src={icon} alt="" className="size-5" />
      </div>
      <div className="flex flex-col gap-1">
        <p className="text-[24px] leading-[1.4] tracking-[-0.48px] text-ink">{title}</p>
        <p className="text-[18px] leading-[1.333] text-muted">{children}</p>
        <LinkRow>
          <span className="text-[18px] font-medium leading-[1.333] text-ink underline">{link}</span>
        </LinkRow>
      </div>
    </div>
  )
}

/** 2.1 - Getting started (how you might have gotten here) */
export default function GettingStartedIntro() {
  return (
    <ContentFrame
      shot={shot}
      shotAlt="Relume export to Figma and the Figma Community kit"
      top={
        <>
          <BrandIcon />
          <div className="flex flex-col items-start gap-8">
            <div className="flex flex-col items-start gap-4">
              <Eyebrow>Getting Started</Eyebrow>
              <Heading>How You Might Have Gotten Here</Heading>
            </div>
            <div className="flex flex-col items-start gap-5">
              <Source icon={iconRelume} title="Relume" link="Next: Step 1">
                You used &quot;Export to Figma&quot; on Relume to bring your sitemap, wireframe, or design into Figma.
              </Source>
              <Source icon={iconFigma} title="Figma Community" link="Relume's components">
                Or you found the Relume Figma Kit on the Figma Community: 1,000+ components and wireframes, ready to use.
              </Source>
            </div>
          </div>
        </>
      }
      bottom={
        <Callout title="Fastest option">
          Manually assembling components in Figma is possible, but it’s much slower than using Site Builder.
        </Callout>
      }
    />
  )
}
