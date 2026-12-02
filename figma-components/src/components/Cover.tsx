import coverBrandIcon from '../assets/cover-brand-icon.svg'
import coverFigma from '../assets/cover-figma.png'
import shot from '../assets/shot-cover.png'
import { FrameCanvas } from '../shared/layout'

/** 0.0 - Cover */
export default function Cover() {
  return (
    <FrameCanvas>
      <div className="absolute left-0 top-0 flex h-[900px] w-[700px] flex-col items-start justify-between gap-8 overflow-hidden p-16">
        <div className="flex w-[572px] flex-col items-start gap-6">
          <div className="flex h-[50px] items-center justify-center rounded-[10px] bg-lime px-[15px]">
            <p className="font-mono text-[27.5px] font-medium uppercase leading-[1.636] tracking-[-0.55px] text-ink">
              Free
            </p>
          </div>
          <h1 className="text-[140px] font-normal leading-none tracking-[-5.6px] text-ink">Relume Figma Kit</h1>
        </div>
        <div className="flex items-start gap-5">
          <div className="flex size-[100px] items-center justify-center rounded-[25px] bg-brand p-[12.5px]">
            <img src={coverBrandIcon} alt="Relume" className="h-[75px] w-[66px]" />
          </div>
          <img src={coverFigma} alt="Figma" className="size-[100px] rounded-[25px] object-cover" />
        </div>
      </div>
      <img src={shot} alt="Relume Site Builder preview" className="absolute right-0 top-0 size-[900px] max-w-none bg-shot" />
    </FrameCanvas>
  )
}
