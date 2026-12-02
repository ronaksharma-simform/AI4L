import art from '../assets/content-art.svg'
import { FrameCanvas } from '../shared/layout'
import { Eyebrow } from '../shared/typography'

const sections = ['What is Relume?', 'Getting Started', 'Resources', 'Support', 'Next Steps']

/** 0.1 - Content */
export default function Content() {
  return (
    <FrameCanvas>
      <div className="flex flex-col items-start gap-4 p-16">
        <Eyebrow className="text-muted">Contents</Eyebrow>
        <ul className="text-[56px] leading-[1.2] tracking-[-1.68px] text-ink">
          {sections.map((s) => (
            <li key={s}>{s}</li>
          ))}
        </ul>
      </div>
      <img src={art} alt="" className="absolute left-[649px] top-[-305px] h-[1096px] w-[1200px] max-w-none" />
    </FrameCanvas>
  )
}
