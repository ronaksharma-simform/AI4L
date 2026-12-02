import shot from '../assets/shot-2-4.png'
import { BrandIcon, Callout, Instructions } from '../shared/blocks'
import { ContentFrame } from '../shared/layout'
import { Body, Eyebrow, Heading } from '../shared/typography'

/** 2.4 - Getting started, step 3 */
export default function GettingStarted4() {
  return (
    <ContentFrame
      shot={shot}
      shotAlt="Importing a Relume project into Figma from the plugin"
      top={
        <>
          <BrandIcon />
          <div className="flex flex-col items-start gap-6">
            <div className="flex flex-col items-start gap-4">
              <Eyebrow>Getting Started - Step 3</Eyebrow>
              <Heading>
                Import your project
                <br />
                into Figma
              </Heading>
              <Body>Now that the Relume Figma Plugin is set up, you can add your project into Figma.</Body>
            </div>
            <Instructions>
              <p>
                Choose a page under WORKSPACE where you want to add your content. We&apos;ve created default pages for
                you.
              </p>
              <p>Select Sitemap, Wireframe, or Style Guide to insert them into your Figma file.</p>
            </Instructions>
          </div>
        </>
      }
      bottom={
        <Callout title="Style wireframes">
          Wireframes sync with the Style guide in your file. Import styled Wireframes by importing both your Style guide
          and Wireframe pages.
        </Callout>
      }
    />
  )
}
