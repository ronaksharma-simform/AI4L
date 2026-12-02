import iconBlockWidth from '../assets/icon-block-width.svg'
import iconGroup from '../assets/icon-group.svg'
import iconTitle from '../assets/icon-title.svg'
import shot from '../assets/shot-1-3.png'
import { BrandIcon, Features, Pillar } from '../shared/blocks'
import { ContentFrame } from '../shared/layout'
import { Body, Eyebrow, Heading } from '../shared/typography'

/** 1.3 - Wireframe */
export default function Wireframe() {
  return (
    <ContentFrame
      shot={shot}
      shotAlt="Relume wireframe built from expert-made components"
      top={
        <>
          <BrandIcon />
          <div className="flex flex-col items-start gap-4">
            <Eyebrow>What is Relume?</Eyebrow>
            <Heading>Sitemap to wireframes</Heading>
            <Body>Your sitemap becomes a wireframe in one click, guided by AI and built from expert-made components.</Body>
          </div>
        </>
      }
      bottom={
        <Features>
          <Pillar icon={iconBlockWidth} title="1,000+ components">
            A library of human-made components covering every section.
          </Pillar>
          <Pillar icon={iconTitle} title="Already speaks like your brand">
            Every section ships with copy created from your brief.
          </Pillar>
          <Pillar icon={iconGroup} title="Designed by experts, not AI guesses">
            Every component is built by expert designers, not an AI&apos;s best guess.
          </Pillar>
        </Features>
      }
    />
  )
}
