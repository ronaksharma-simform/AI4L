import shot from '../assets/shot-2-2.png'
import { BrandIcon, Instructions } from '../shared/blocks'
import { ContentFrame } from '../shared/layout'
import { Body, Eyebrow, Heading } from '../shared/typography'

/** 2.2 - Getting started, step 1 */
export default function GettingStarted2() {
  return (
    <ContentFrame
      shot={shot}
      shotAlt="Searching for the Relume plugin in Figma actions"
      top={
        <>
          <BrandIcon />
          <div className="flex flex-col items-start gap-6">
            <div className="flex flex-col items-start gap-4">
              <Eyebrow>Getting Started - Step 1</Eyebrow>
              <Heading>
                Install the Relume
                <br />
                Figma plugin
              </Heading>
              <Body>
                To access your Sitemaps, Wireframes and Designs from Relume, you&apos;ll need to install the Relume
                Figma Plugin.
              </Body>
            </div>
            <Instructions>
              <p>You should have the latest version of the Relume Figma Kit opened in Figma.</p>
              <p>In Figma, go to Actions then search for &quot;Relume&quot; and select the Relume Plugin.</p>
            </Instructions>
          </div>
        </>
      }
    />
  )
}
