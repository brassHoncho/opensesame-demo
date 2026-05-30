import { useState } from 'react'
import backlog from '../data/backlog.json'
import roadmap from '../data/roadmap.json'
import type { BacklogItem, RoadmapPillar } from '../lib/schemas'
import SectionHeader from '../components/shared/SectionHeader'

const BACKLOG = backlog as BacklogItem[]
const ROADMAP = roadmap as RoadmapPillar[]

const PHASE_LABEL: Record<1 | 2 | 3, { title: string; window: string }> = {
  1: { title: 'Phase 1', window: 'Days 1-90 — Foundation: Marketplace RAG citation gate, AI Champion embed, Lab eval framework, CS variance investigator' },
  2: { title: 'Phase 2', window: 'Days 91-180 — Composition: tool registry + internal agent fleet + Simon co-authoring loop' },
  3: { title: 'Phase 3', window: 'Days 181-365 — Infrastructure: OpenSesame as embeddable Workforce Reinvention layer' },
}

const SEED_PROMPTS = [
  'Walk me through the Day 1 Backlog and prioritize for impact on the AI Champion rollout',
  'Why is Marketplace RAG citation gating Pillar 1 instead of later?',
  'How does the forward-deployed Champion embed pattern extend across teams over 12 months?',
  'Compare the tool registry leverage to a per-agent-direct-API approach',
  'What changes if Workforce Reinvention adds a second cohort (e.g., Operations)?',
  'How does this roadmap pair with the AI Innovation Lab\'s 3-week cadence?',
]

export default function RoadmapTab() {
  const [openPillar, setOpenPillar] = useState<number | null>(1)

  return (
    <div className="flex flex-col gap-8">
      <SectionHeader
        title="Roadmap"
        subtitle="Built for the JD's 30/60/90/180-day objectives + the May 14 2026 AI Innovation Lab cadence + the Workforce Reinvention Engine motion. 8 pillars, 3 phases, 12 months."
        ownedBy={[
          { name: 'Aaron Bridges', role: 'Co-Founder · Likely CTO' },
        ]}
      />

      <section className="rounded-xl border border-os-primary/30 bg-orange-50/40 p-5">
        <div className="flex items-baseline gap-3 mb-1">
          <h3 className="text-base font-semibold text-os-primary">Day 1 Backlog — Quick Wins</h3>
          <span className="text-xs text-os-text-muted">
            6 items · evidence-grounded from the May 14 2026 AI Innovation Lab launch PR + the JD's 30/60/90/180-day objectives + the AI Champion (Sales/Marketing/Finance) framing + the Marketplace's 60K-course retrieval surface
          </span>
        </div>
        <p className="text-sm text-os-text-muted mb-4">
          Things I'd ship in the first two weeks at OpenSesame. Each item is scoped, time-estimated, and grounded in a specific public-data observation or industry-standard pattern.
        </p>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="text-left text-xs uppercase tracking-wide text-os-text-muted border-b border-os-border">
                <th className="py-2 pr-3 w-8">#</th>
                <th className="py-2 pr-3">Ship</th>
                <th className="py-2 pr-3 w-32">Estimate</th>
                <th className="py-2">Why it matters</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-os-border">
              {BACKLOG.map((item) => (
                <tr key={item.id} className="align-top">
                  <td className="py-3 pr-3 font-mono text-xs text-os-primary">{item.number}</td>
                  <td className="py-3 pr-3">
                    <div className="font-medium">{item.title}</div>
                    <div className="text-xs text-os-text-muted mt-1">{item.description}</div>
                    <div className="text-xs text-os-text-muted mt-1 italic">
                      Evidence: {item.evidence}
                    </div>
                  </td>
                  <td className="py-3 pr-3 text-xs text-os-text-muted whitespace-nowrap">
                    {item.estimate}
                  </td>
                  <td className="py-3 text-xs">{item.businessOutcome}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {([1, 2, 3] as const).map((phase) => {
        const pillars = ROADMAP.filter((p) => p.phase === phase)
        return (
          <section key={phase}>
            <div className="mb-3 flex items-baseline gap-3">
              <h3 className="text-lg font-semibold">{PHASE_LABEL[phase].title}</h3>
              <span className="text-sm text-os-text-muted">{PHASE_LABEL[phase].window}</span>
            </div>
            <div className="grid gap-3">
              {pillars.map((pillar) => {
                const isOpen = openPillar === pillar.pillarNumber
                return (
                  <article
                    key={pillar.pillarNumber}
                    className="rounded-xl border border-os-border bg-white shadow-sm overflow-hidden"
                  >
                    <button
                      type="button"
                      onClick={() => setOpenPillar(isOpen ? null : pillar.pillarNumber)}
                      className="w-full text-left px-5 py-4 flex items-start gap-4 hover:bg-os-surface transition-colors"
                      aria-expanded={isOpen}
                    >
                      <span className="font-mono text-xs text-os-primary font-bold w-12 shrink-0 mt-0.5">
                        Pillar {pillar.pillarNumber}
                      </span>
                      <div className="flex-1 min-w-0">
                        <h4 className="font-semibold text-base">{pillar.title}</h4>
                        <p className="text-sm text-os-text-muted mt-1">{pillar.summary}</p>
                      </div>
                      <span className="text-os-text-muted text-sm mt-0.5 shrink-0">
                        {isOpen ? '−' : '+'}
                      </span>
                    </button>
                    {isOpen && (
                      <ol className="border-t border-os-border divide-y divide-os-border">
                        {pillar.steps.map((step) => (
                          <li
                            key={step.day}
                            className="px-5 py-3 flex gap-4 text-sm hover:bg-os-surface/50"
                          >
                            <span className="font-mono text-xs text-os-text-muted w-24 shrink-0">
                              {step.day}
                            </span>
                            <span>{step.description}</span>
                          </li>
                        ))}
                      </ol>
                    )}
                  </article>
                )
              })}
            </div>
          </section>
        )
      })}

      <section>
        <h3 className="text-sm font-semibold mb-3">Ask the Co-Pilot</h3>
        <div className="grid gap-2 md:grid-cols-2">
          {SEED_PROMPTS.map((prompt) => (
            <button
              key={prompt}
              type="button"
              onClick={() =>
                window.dispatchEvent(new CustomEvent('open-copilot', { detail: { prompt } }))
              }
              className="text-left rounded-lg border border-os-border bg-white px-4 py-3 text-sm hover:border-os-primary transition-colors"
            >
              {prompt}
            </button>
          ))}
        </div>
      </section>
    </div>
  )
}
