import iconBlockWidth from '../assets/icon-block-width.svg'
import iconExternal from '../assets/icon-external.svg'
import iconPageGroup from '../assets/icon-page-group.svg'
import iconRelumeLogo from '../assets/icon-relume-logo.svg'
import shot from '../assets/shot-1-1.png'
import { BrandIcon, Features, Pillar } from '../shared/blocks'
import { ContentFrame } from '../shared/layout'
import { Body, Eyebrow, Heading } from '../shared/typography'

/** 1.1 - About */
export default function About() {
  return (
    <ContentFrame
      shot={shot}
      shotAlt="Relume Site Builder showing a hotel landing page design"
      top={
        <>
          <BrandIcon />
          <div className="flex flex-col items-start gap-4">
            <Eyebrow>What is Relume?</Eyebrow>
            <Heading>
              The AI does the work.
              <br />
              You make the calls.
            </Heading>
            <Body>
              Relume is an AI-powered platform for building and growing marketing websites.
              <br />
              <br />
              Trusted by 1M+ freelancers and agencies, and built on the component system behind 2 million websites.
            </Body>
          </div>
        </>
      }
      bottom={
        <Features>
          <Pillar icon={iconPageGroup} title="Brief in. Site out.">
            Turn one brief into a sitemap, wireframe, and finished design.
          </Pillar>
          <Pillar icon={iconBlockWidth} title="1000+ components">
            A library of human-made components covering every section.
          </Pillar>
          <Pillar icon={iconExternal} title="Export anywhere">
            Export to Figma, Webflow, React, or straight into your AI tools.
          </Pillar>
          <Pillar icon={iconRelumeLogo} title="Grow with ‘Publish’" badge="NEW">
            Or publish directly on Relume, then keep growing it with AI agents.
          </Pillar>
        </Features>
      }
    />
  )
}
