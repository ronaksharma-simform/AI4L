import shot from '../assets/shot-3-1.png'
import { BrandIcon, LinkRow } from '../shared/blocks'
import { ContentFrame } from '../shared/layout'
import { Body, Eyebrow, Heading, LinkText } from '../shared/typography'

/** 3.1 - Resources */
export default function ResourcesIntro() {
  return (
    <ContentFrame
      shot={shot}
      shotAlt="Relume Resources help centre"
      top={
        <>
          <BrandIcon />
          <div className="flex flex-col items-start gap-4">
            <Eyebrow>Resources</Eyebrow>
            <Heading>Everything you need to learn Relume</Heading>
            <Body>
              Guides, videos, and FAQs for using Relume, whether you&apos;re just getting started or want to go deeper
              on a specific feature.
            </Body>
            <LinkRow>
              <LinkText>Go to Relume Resources</LinkText>
            </LinkRow>
          </div>
        </>
      }
    />
  )
}
