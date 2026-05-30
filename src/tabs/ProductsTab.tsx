import { useMemo } from 'react'
import construction from '../data/construction.json'
import leadTemplates from '../data/leadTemplates.json'
import connectedSystems from '../data/connectedSystems.json'
import type { ConstructionProject, LeadTemplate, ConnectedSystemsByTab } from '../lib/schemas'
import { fmtRelativeTime } from '../lib/format'
import SectionHeader from '../components/shared/SectionHeader'
import KpiStrip from '../components/shared/KpiStrip'
import KpiCard from '../components/shared/KpiCard'
import ConnectedSystems from '../components/shared/ConnectedSystems'

const MODULES = construction as ConstructionProject[]
const TMPL = leadTemplates as LeadTemplate[]
const CONN = connectedSystems as ConnectedSystemsByTab

const SEED_PROMPTS = [
  "Compare Marketplace (60K catalog) vs Simon (AI-generated) — when does each win?",
  "Walk me through Oro's patented color skill-gap assessment — how does grounding work?",
  "How does AI Coach compose against Marketplace + Simon content in the Phase 2 roadmap?",
  "What's the Workforce Reinvention Engine motion — software + content + services?",
  "Show me which products the AI Innovation Lab is shipping fastest against",
  "Draft Josh's product roadmap update using today's data",
]

export default function ProductsTab() {
  const totalCourses = 60000
  const totalLanguages = 70
  const totalPublishers = 150
  const _t = useMemo(() => TMPL.length, [])
  void _t

  return (
    <div className="flex flex-col gap-8">
      <SectionHeader
        title="Products"
        subtitle="Josh Blank's CPO domain — Marketplace + Simon + Oro + AI Coach, wrapped by the Workforce Reinvention Engine, accelerated by the AI Innovation Lab. Six named modules, all anchored from opensesame.com + the May 14 2026 Lab launch PR."
        ownedBy={{ name: 'Josh Blank', role: 'President · CPO · Co-Founder' }}
      />

      <KpiStrip>
        <KpiCard label="Course catalog" value={`${totalCourses.toLocaleString()}+`} delta={0.0} caption="real — opensesame.com Marketplace" />
        <KpiCard label="Languages" value={`${totalLanguages}+`} delta={0.0} caption="real — Simon translation" />
        <KpiCard label="Publishers" value={`${totalPublishers}+`} delta={0.0} caption="real — Plus tier + standard" />
        <KpiCard label="Product modules" value={MODULES.length.toString()} delta={1} caption="incl. May 14 Lab" />
      </KpiStrip>

      <section>
        <h3 className="text-sm font-semibold mb-3">Product modules — all 6 named on opensesame.com or in the Lab launch PR</h3>
        <div className="grid gap-3 lg:grid-cols-2">
          {MODULES.map((p) => (
            <article key={p.id} className="rounded-xl border border-os-border bg-white p-5 shadow-sm flex flex-col gap-2">
              <div className="flex items-baseline justify-between gap-2">
                <h4 className="text-sm font-semibold">{p.name}</h4>
                <span className="text-xs px-2 py-0.5 rounded-full border bg-os-surface border-os-border text-os-text-muted">{p.fundId}</span>
              </div>
              <div className="text-xs text-os-text-muted italic leading-relaxed">{p.notes}</div>
              <div className="text-xs text-os-text-muted mt-1 border-t border-os-border pt-2">
                <span className="font-medium text-os-text">Status: </span>{p.expectedCO}
              </div>
            </article>
          ))}
        </div>
      </section>

      <div className="rounded-xl border border-os-border bg-white shadow-sm overflow-hidden">
        <div className="px-5 py-3 border-b border-os-border">
          <h3 className="text-sm font-semibold">Champion + Workforce prompt templates in rotation</h3>
          <div className="text-xs text-os-text-muted">10 templates spanning Sales, Marketing, Finance Champions + internal Workforce Reinvention workflows. Templates compose against the same Marketplace/Oro/Simon tool registry.</div>
        </div>
        <ul className="divide-y divide-os-border">
          {TMPL.map((t) => (
            <li key={t.id} className="px-4 py-3 text-sm">
              <div className="flex items-center gap-2 mb-1">
                <span className="text-[10px] font-medium px-2 py-0.5 rounded-full border bg-os-surface border-os-border text-os-text-muted">
                  {t.category}
                </span>
                <span className="text-xs text-os-text-muted ml-auto tabular-nums">
                  {fmtRelativeTime(t.lastSeenMinutesAgo)} · {t.routedToFlagshipPct}% route hit
                </span>
              </div>
              <div className="text-os-text">{t.inquiry}</div>
            </li>
          ))}
        </ul>
      </div>

      <ConnectedSystems items={CONN.products ?? []} />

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
