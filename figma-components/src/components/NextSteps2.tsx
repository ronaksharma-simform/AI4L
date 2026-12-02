import figmaBadge from '../assets/figma-badge.png'
import linkIcon from '../assets/link-icon-5-2.svg'
import shot from '../assets/shot-5-2.png'
import { BrandIcon, Callout, LinkList, ResourceLink } from '../shared/blocks'
import { ContentFrame } from '../shared/layout'
import { Body, Eyebrow, Heading } from '../shared/typography'

/** 5.2 - Next Steps (Webflow) */
export default function NextSteps2() {
  return (
    <ContentFrame
      shot={shot}
      shotAlt="Relume project imported into Webflow"
      top={
        <>
          <BrandIcon />
          <div className="flex flex-col items-start gap-4">
            <Eyebrow>Next Steps</Eyebrow>
            <Heading>Publish on Webflow</Heading>
            <Body>
              This seamless integration helps you translate your designs into a functional Webflow site. For detailed
              guidance, watch the tutorials:
            </Body>
            <LinkList>
              <ResourceLink icon={linkIcon}>Figma to Webflow with Relume</ResourceLink>
              <ResourceLink icon={linkIcon}>Import Relume Project into Webflow</ResourceLink>
              <ResourceLink icon={linkIcon}>Setting Up Your Webflow Style Guide</ResourceLink>
            </LinkList>
          </div>
        </>
      }
      bottom={
        <Callout title="The Figma to Weblfow Plugin">
          The Figma to Webflow plugin is not developed by us, and it does not integrate well with Relume; we advise
          against using it.
        </Callout>
      }
    >
      <img src={figmaBadge} alt="Figma" className="absolute left-[1496px] top-6 size-20 rounded-[20px]" />
    </ContentFrame>
  )
}
