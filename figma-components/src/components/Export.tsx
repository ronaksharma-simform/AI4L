import iconCode from '../assets/icon-code.svg'
import iconExportFigma from '../assets/icon-export-figma.svg'
import iconExportReact from '../assets/icon-export-react.svg'
import iconExportWebflow from '../assets/icon-export-webflow.svg'
import shot from '../assets/shot-1-6.png'
import { BrandIcon, Features, Pillar } from '../shared/blocks'
import { ContentFrame } from '../shared/layout'
import { Body, Eyebrow, Heading } from '../shared/typography'

/** 1.6 - Export */
export default function Export() {
  return (
    <ContentFrame
      shot={shot}
      shotAlt="Relume export options for Figma, Webflow and React"
      top={
        <>
          <BrandIcon />
          <div className="flex flex-col items-start gap-4">
            <Eyebrow>What is Relume?</Eyebrow>
            <Heading>Export anywhere</Heading>
            <Body>
              Choose from 1,000+ responsive components to build a complete site, then export straight into Figma,
              Webflow or React, or pull them into your AI tools with the Relume Library MCP.
            </Body>
          </div>
        </>
      }
      bottom={
        <Features>
          <Pillar icon={iconExportFigma} title="Figma">
            Editable auto-layout with real variables and variants
          </Pillar>
          <Pillar icon={iconExportWebflow} title="Webflow">
            Clean client-first classes, ready with no cleanup
          </Pillar>
          <Pillar icon={iconExportReact} title="React">
            Coded with Tailwind CSS and shadcn/ui component
          </Pillar>
          <Pillar icon={iconCode} title="MCP">
            1,000+ components, available inside Claude, Cursor, and all AI tools.
          </Pillar>
        </Features>
      }
    />
  )
}
