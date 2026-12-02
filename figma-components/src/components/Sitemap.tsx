import shot from '../assets/shot-1-2.png'
import { BrandIcon, Callout } from '../shared/blocks'
import { ContentFrame } from '../shared/layout'
import { Body, Eyebrow, Heading } from '../shared/typography'

/** 1.2 - Sitemap */
export default function Sitemap() {
  return (
    <ContentFrame
      shot={shot}
      shotAlt="Relume sitemap generated from a brief"
      top={
        <>
          <BrandIcon />
          <div className="flex flex-col items-start gap-4">
            <Eyebrow>What is Relume?</Eyebrow>
            <Heading>Brief to sitemap</Heading>
            <Body>
              Give Relume a prompt, a brief, notes from a call, anything you’ve got and it maps out every page and
              section based on your needs.
              <br />
              <br />
              Ready for you to approve, adjust, or rebuild.
            </Body>
          </div>
        </>
      }
      bottom={
        <Callout title="Stuck on your prompt?">
          The ChatGPT-Powered Prompt Builder helps you draft one. Give it a try →
        </Callout>
      }
    />
  )
}
