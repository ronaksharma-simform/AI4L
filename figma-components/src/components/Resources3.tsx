import overlay from '../assets/shot-3-3-overlay.png'
import shot from '../assets/shot-3-3.png'
import { BrandIcon, LinkRow } from '../shared/blocks'
import { ContentFrame } from '../shared/layout'
import { Body, Eyebrow, Heading, LinkText } from '../shared/typography'

/** 3.3 - Resources (FAQs) */
export default function Resources3() {
  return (
    <ContentFrame
      shot={shot}
      shotAlt="Relume Resources FAQ background"
      top={
        <>
          <BrandIcon />
          <div className="flex flex-col items-start gap-4">
            <Eyebrow>Resources</Eyebrow>
            <Heading>Answers, without the wait</Heading>
            <Body>
              Quick answers on installing the plugin, importing your sitemap, customizing components, and more.
            </Body>
            <LinkRow>
              <LinkText>Find your answer</LinkText>
            </LinkRow>
          </div>
        </>
      }
    >
      <img
        src={overlay}
        alt="Relume Resources FAQs page"
        className="absolute left-[837px] top-16 h-[853px] w-[1626px] max-w-none"
      />
    </ContentFrame>
  )
}
