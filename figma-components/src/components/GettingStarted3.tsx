import shot from '../assets/shot-2-3.png'
import { BrandIcon, Instructions } from '../shared/blocks'
import { ContentFrame } from '../shared/layout'
import { Body, Eyebrow, Heading } from '../shared/typography'

/** 2.3 - Getting started, step 2 */
export default function GettingStarted3() {
  return (
    <ContentFrame
      shot={shot}
      shotAlt="Relume Figma plugin login screen"
      top={
        <>
          <BrandIcon />
          <div className="flex flex-col items-start gap-6">
            <div className="flex flex-col items-start gap-4">
              <Eyebrow>Getting Started - Step 2</Eyebrow>
              <Heading>
                Run the Relume
                <br />
                Figma plugin
              </Heading>
              <Body>
                To use the Relume Figma Kit, you&apos;ll need to run
                <br />
                the Relume Figma Plugin.
              </Body>
            </div>
            <Instructions>
              <p>After running the plugin, log in to Relume.</p>
              <p>A confirmation tab will open; once linked, close the tab and return to Figma.</p>
              <p>Navigate within the plugin to the project you are working on.</p>
            </Instructions>
          </div>
        </>
      }
    />
  )
}
