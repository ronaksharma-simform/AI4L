import iconGlobe from '../assets/icon-globe.svg'
import iconGroup from '../assets/icon-group.svg'
import iconTrending from '../assets/icon-trending.svg'
import shot from '../assets/shot-5-3.png'
import { BrandIcon, Features, LinkRow, Pillar } from '../shared/blocks'
import { ContentFrame } from '../shared/layout'
import { Body, Eyebrow, Heading } from '../shared/typography'

/** 5.3 - Next Steps (publish on Relume) */
export default function NextSteps3() {
  return (
    <ContentFrame
      shot={shot}
      shotAlt="Publishing a site straight from Relume"
      top={
        <>
          <BrandIcon />
          <div className="flex flex-col items-start gap-4">
            <Eyebrow>Next Steps</Eyebrow>
            <Heading>Or, Publish on Relume</Heading>
            <Body>
              Skip the export entirely. Publish straight from Relume: hosting, domain, and SSL included, and your site
              keeps improving after launch.
            </Body>
            <LinkRow>
              <span className="flex h-10 items-center justify-center rounded-lg bg-accent px-3 text-[16px] font-medium leading-[1.5] text-white">
                Start for free
              </span>
            </LinkRow>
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
