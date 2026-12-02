import linkIconA from '../assets/link-icon-3-2a.svg'
import linkIconB from '../assets/link-icon-3-2b.svg'
import linkIconC from '../assets/link-icon-3-2c.svg'
import shot from '../assets/shot-3-2.png'
import { BrandIcon, LinkList, ResourceLink } from '../shared/blocks'
import { ContentFrame } from '../shared/layout'
import { Body, Eyebrow, Heading } from '../shared/typography'

/** 3.2 - Resources (fast track) */
export default function Resources2() {
  return (
    <ContentFrame
      shot={shot}
      shotAlt="Relume and Figma getting started videos"
      top={
        <>
          <BrandIcon />
          <div className="flex flex-col items-start gap-4">
            <Eyebrow>Resources</Eyebrow>
            <Heading>The fast track through Relume &amp; Figma</Heading>
            <Body>
              A curated path through Relume and Figma, videos and guides, in the order that&apos;ll get you moving
              fastest.
            </Body>
            <LinkList>
              <ResourceLink icon={linkIconA}>Relume: Getting Started</ResourceLink>
              <ResourceLink icon={linkIconA}>Customizing Relume Figma Kit</ResourceLink>
              <ResourceLink icon={linkIconB} align="items-center">
                Get started with Figma
              </ResourceLink>
              <ResourceLink icon={linkIconC}>Figma’s Best Practice Guides</ResourceLink>
            </LinkList>
          </div>
        </>
      }
    />
  )
}
