import linkIcon from '../assets/link-icon-5-1.svg'
import shot from '../assets/shot-5-1.png'
import { BrandIcon, LinkRow, ResourceLink } from '../shared/blocks'
import { ContentFrame } from '../shared/layout'
import { Body, Eyebrow, Heading } from '../shared/typography'

/** 5.1 - Next Steps (Figma Sites) */
export default function NextStepsIntro() {
  return (
    <ContentFrame
      shot={shot}
      shotAlt="Publishing a Relume project on Figma Sites"
      top={
        <>
          <BrandIcon />
          <div className="flex flex-col items-start gap-4">
            <Eyebrow>Next Steps</Eyebrow>
            <Heading>Publish on Figma Sites</Heading>
            <Body>
              Once you&apos;ve finalized your site in Figma Design, copy and paste it into a Figma Sites file to publish
              it to the web. Figma Sites also lets you add linking, interactions, and responsiveness before you publish.
            </Body>
            <LinkRow>
              <ResourceLink icon={linkIcon} align="items-center">
                Import Relume project in Figma Sites
              </ResourceLink>
            </LinkRow>
          </div>
        </>
      }
    />
  )
}
