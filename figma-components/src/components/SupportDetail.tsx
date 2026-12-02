import iconGlobe from '../assets/icon-globe-support.svg'
import iconGroup from '../assets/icon-group-support.svg'
import iconTrending from '../assets/icon-trending-support.svg'
import linkIcon from '../assets/link-icon-4-1.svg'
import shot from '../assets/shot-4-1.png'
import { BrandIcon, Features, LinkRow, Pillar, ResourceLink } from '../shared/blocks'
import { ContentFrame } from '../shared/layout'
import { Body, Eyebrow, Heading } from '../shared/typography'

/** 4.1 - Support */
export default function SupportDetail() {
  return (
    <ContentFrame
      shot={shot}
      shotAlt="Relume community and support channels"
      top={
        <>
          <BrandIcon />
          <div className="flex flex-col items-start gap-4">
            <Eyebrow>Support</Eyebrow>
            <Heading>Find your people</Heading>
            <Body>
              Get fast support from our team, connect with other expert designers, and ask questions as they come up.
            </Body>
            <LinkRow>
              <ResourceLink icon={linkIcon}>Join Relume Slack Community</ResourceLink>
            </LinkRow>
          </div>
        </>
      }
      bottom={
        <Features>
          <Pillar icon={iconTrending} title="Meet expert designers">
            Learn from others building the same way you are.
          </Pillar>
          <Pillar icon={iconGlobe} title="Talk to our team">
            Get real answers from the people who build Relume.
          </Pillar>
          <Pillar icon={iconGroup} title="Find your next gig">
            Freelance and agency opportunities, shared by the community.
          </Pillar>
        </Features>
      }
    />
  )
}
