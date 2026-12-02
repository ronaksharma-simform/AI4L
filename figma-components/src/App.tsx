import type { ComponentType } from 'react'
import About from './components/About'
import Content from './components/Content'
import Cover from './components/Cover'
import Design from './components/Design'
import Export from './components/Export'
import GettingStarted from './components/GettingStarted'
import GettingStarted2 from './components/GettingStarted2'
import GettingStarted3 from './components/GettingStarted3'
import GettingStarted4 from './components/GettingStarted4'
import GettingStartedIntro from './components/GettingStartedIntro'
import NextSteps from './components/NextSteps'
import NextSteps2 from './components/NextSteps2'
import NextSteps3 from './components/NextSteps3'
import NextStepsIntro from './components/NextStepsIntro'
import Publish from './components/Publish'
import Resources from './components/Resources'
import Resources2 from './components/Resources2'
import Resources3 from './components/Resources3'
import ResourcesIntro from './components/ResourcesIntro'
import Sitemap from './components/Sitemap'
import Support from './components/Support'
import SupportDetail from './components/SupportDetail'
import WhatIsRelume from './components/WhatIsRelume'
import Wireframe from './components/Wireframe'

type FrameEntry = {
  /** Figma node id of the frame. */
  id: string
  /** Figma frame name. */
  name: string
  Component: ComponentType
}

/** All 24 frames of the "Figma Basics" page, in frame-number order. */
const frames: FrameEntry[] = [
  { id: '2609:30795', name: '0.0 - Cover', Component: Cover },
  { id: '2609:30991', name: '0.1 - Content', Component: Content },
  { id: '2609:30961', name: '1.0 - What is Relume', Component: WhatIsRelume },
  { id: '2609:31429', name: '1.1 - About', Component: About },
  { id: '2609:31587', name: '1.2 - Sitemap', Component: Sitemap },
  { id: '2609:33577', name: '1.3 - Wireframe', Component: Wireframe },
  { id: '2609:33598', name: '1.4 - Design', Component: Design },
  { id: '2609:33626', name: '1.5 - Publish', Component: Publish },
  { id: '2609:33765', name: '1.6 - Export', Component: Export },
  { id: '2609:30967', name: '2.0 - Getting Started', Component: GettingStarted },
  { id: '2609:31647', name: '2.1 - Getting started', Component: GettingStartedIntro },
  { id: '2609:33459', name: '2.2 - Getting started', Component: GettingStarted2 },
  { id: '2609:33482', name: '2.3 - Getting started', Component: GettingStarted3 },
  { id: '2609:33508', name: '2.4 - Getting started', Component: GettingStarted4 },
  { id: '2609:30973', name: '3.0 - Resources', Component: Resources },
  { id: '2609:31692', name: '3.1 - Resources', Component: ResourcesIntro },
  { id: '2609:33403', name: '3.2 - Resources', Component: Resources2 },
  { id: '2609:33436', name: '3.3 - Resources', Component: Resources3 },
  { id: '2609:30979', name: '4.0 - Support', Component: Support },
  { id: '2609:33009', name: '4.1 - Support', Component: SupportDetail },
  { id: '2609:30985', name: '5.0 - Next Steps', Component: NextSteps },
  { id: '2609:33049', name: '5.1 - Next Steps', Component: NextStepsIntro },
  { id: '2609:33070', name: '5.2 - Next Steps', Component: NextSteps2 },
  { id: '2609:33262', name: '5.3 - Next Steps', Component: NextSteps3 },
]

export default function App() {
  return (
    <main className="mx-auto flex w-max flex-col gap-12 px-8 py-10">
      <header>
        <h1 className="text-2xl font-medium text-ink">Figma Basics: {frames.length} frames</h1>
        <p className="text-sm text-muted">Each frame is rendered at its design size of 1600 × 900.</p>
      </header>
      {frames.map(({ id, name, Component }) => (
        <section key={id} aria-label={name}>
          <h2 className="mb-2 font-mono text-sm text-ink">
            {name} <span className="text-muted">({id})</span>
          </h2>
          <div className="shadow-lg">
            <Component />
          </div>
        </section>
      ))}
    </main>
  )
}
