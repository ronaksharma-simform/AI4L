import iconGlobe from '../assets/icon-globe.svg'
import iconGroup from '../assets/icon-group.svg'
import iconTrending from '../assets/icon-trending.svg'
import shot from '../assets/shot-1-5.png'
import { BrandIcon, Features, Pillar } from '../shared/blocks'
import { ContentFrame } from '../shared/layout'
import { Body, Eyebrow, Heading } from '../shared/typography'

/** 1.5 - Publish */
export default function Publish() {
  return (
    <ContentFrame
      shot={shot}
      shotAlt="Relume Site Builder publishing a hotel website"
      top={
        <>
          <BrandIcon />
          <div className="flex flex-col items-start gap-4">
            <Eyebrow>What is Relume?</Eyebrow>
            <Heading>Publish on Relume</Heading>
            <Body>
              Brief to live site in one flow, custom domain and SSL handled. What you ship keeps improving after launch
              as the system learns what works.
            </Body>
          </div>
        </>
      }
      bottom={
        <Features>
          <Pillar icon={iconGlobe} title="Hosting, handled">
            Global edge network, SSL, and 99.99% uptime, no setup required.
          </Pillar>
          <Pillar icon={iconTrending} title="Gets better on its own">
            One shared system across every site: we improve it, yours improves.
          </Pillar>
          <Pillar icon={iconGroup} title="A team, not a chatbot">
            Each AI agent specializes in one part of your site, and improves it.
          </Pillar>
        </Features>
      }
    />
  )
}
