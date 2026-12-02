import iconColorScheme from '../assets/icon-color-scheme.svg'
import iconCursor from '../assets/icon-cursor.svg'
import iconLayers from '../assets/icon-layers.svg'
import shot from '../assets/shot-1-4.png'
import { BrandIcon, Features, Pillar } from '../shared/blocks'
import { ContentFrame } from '../shared/layout'
import { Body, Eyebrow, Heading } from '../shared/typography'

/** 1.4 - Design */
export default function Design() {
  return (
    <ContentFrame
      shot={shot}
      shotAlt="Relume designed website mock-ups"
      top={
        <>
          <BrandIcon />
          <div className="flex flex-col items-start gap-4">
            <Eyebrow>What is Relume?</Eyebrow>
            <Heading>Wireframes to designs</Heading>
            <Body>
              Your wireframe becomes a fully designed site in one click, styled from your brief or your own branding, on
              rails that won&apos;t let it break.
              <br />
              <br />
              Ready for you to make it yours.
            </Body>
          </div>
        </>
      }
      bottom={
        <Features>
          <Pillar icon={iconCursor} title="Edit anything, on rails">
            Change colors, fonts, or spacing freely, it&apos;ll still look like a pro made it.
          </Pillar>
          <Pillar icon={iconLayers} title="Consistent everywhere">
            One style guide updates every page at once, dark mode included.
          </Pillar>
          <Pillar icon={iconColorScheme} title="Schemes and themes">
            Save color combinations or full design directions, for client approval.
          </Pillar>
        </Features>
      }
    />
  )
}
