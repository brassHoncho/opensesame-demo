import { useMemo } from 'react'
import connectedSystems from '../data/connectedSystems.json'
import construction from '../data/construction.json'
import type { ConstructionProject, ConnectedSystemsByTab, ConnectedSystem } from '../lib/schemas'
import SectionHeader from '../components/shared/SectionHeader'
import KpiStrip from '../components/shared/KpiStrip'
import KpiCard from '../components/shared/KpiCard'
import ConnectedSystems from '../components/shared/ConnectedSystems'

const MODULES = construction as ConstructionProject[]
const CONN = connectedSystems as ConnectedSystemsByTab

const SEED_PROMPTS = [
  "Walk me through the Marketplace catalog refresh lag — what's the right freshness SLA pattern?",
  "How does the Meridian LMS partner integration actually flow when a customer adds new content?",
  "Compare the multi-publisher CDN pattern to a single-CDN design — failure modes?",
  "Where do MCP servers fit between Marketplace + Oro + Simon + Champion workflows?",
  "Show me which systems are in the critical path of a Champion-shipping-a-new-workflow flow",
  "Draft Aaron's weekly systems-health update using today's sync states",
]

const STATUS_STYLE: Record<ConnectedSystem['status'], string> = {
  ok: 'bg-emerald-50 text-emerald-700 border-emerald-200',
  warn: 'bg-amber-50 text-amber-700 border-amber-200',
  error: 'bg-red-50 text-red-700 border-red-200',
}

const DATA_FLOWS = [
  { id: 'f1', name: 'Customer asks: "which courses cover X?"', steps: ['Champion-facing query', 'Marketplace API retrieval (60K courses)', 'Citation-gated LLM answer', 'Course IDs cited + publisher metadata + last-refresh date', 'Champion approves + sends to colleague'] },
  { id: 'f2', name: 'Simon course creation', steps: ['Customer L&D uploads source assets', 'Simon auto-outline + asset chunking', 'LLM generates draft course (Anthropic / OpenAI)', 'WCAG accessibility pass', 'Translate to selected languages (up to 70+)', 'LMS-deploy via SCORM/xAPI/cmi5'] },
  { id: 'f3', name: 'Oro skill-gap → learning path', steps: ['Customer org\'s role architecture ingested', 'Employee skill self-assessment + manager calibration', 'Patented color skill-gap mapping', 'Marketplace + Simon course recommendation', 'In-workflow delivery via Slack / Teams / email'] },
  { id: 'f4', name: 'AI Innovation Lab feature ship', steps: ['Concept identified (Champion or internal team)', 'Lab spec drafted (3-week budget)', 'Agents author code + tests', 'Human review gate (scope + ship)', 'Beta release + customer pilot', 'Eval framework regression test'] },
]

export default function SystemsTab() {
  const allSystems = useMemo(() => CONN.systems ?? [], [])
  const okCount = allSystems.filter(s => s.status === 'ok').length
  const warnCount = allSystems.filter(s => s.status === 'warn').length
  const errorCount = allSystems.filter(s => s.status === 'error').length

  return (
    <div className="flex flex-col gap-8">
      <SectionHeader
        title="Connected Systems"
        subtitle="Aaron Bridges' tech-ops domain — OpenSesame's products + LLM providers + LMS partners (Meridian) + content publisher network + customer integrations. Multi-vendor where it matters."
        ownedBy={{ name: 'Aaron Bridges', role: 'Co-Founder · Likely CTO' }}
      />

      <KpiStrip>
        <KpiCard label="Systems connected" value={allSystems.length.toString()} caption="products + providers + partners" />
        <KpiCard label="Healthy" value={okCount.toString()} delta={0} caption="green status" />
        <KpiCard label="Lagging" value={warnCount.toString()} delta={2} caption="warn — see below" />
        <KpiCard label="Down" value={errorCount.toString()} caption="error status" />
      </KpiStrip>

      <div className="rounded-xl border border-os-border bg-white shadow-sm overflow-hidden">
        <div className="px-5 py-3 border-b border-os-border">
          <h3 className="text-sm font-semibold">Stack health — products + LLM + LMS partners + publishers + customer integrations</h3>
          <div className="text-xs text-os-text-muted">Warn states reflect today's reality: Marketplace catalog refresh at 4hr lag, Meridian partner sync backlog (412 configs), content publisher CDN lag affecting 38 tenants.</div>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="text-left text-xs uppercase tracking-wide text-os-text-muted border-b border-os-border">
                <th className="px-4 py-2">System</th>
                <th className="px-4 py-2">Role</th>
                <th className="px-4 py-2 text-right">Last sync</th>
                <th className="px-4 py-2">Metric</th>
                <th className="px-4 py-2 text-right">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-os-border">
              {allSystems.map((s) => (
                <tr key={s.name}>
                  <td className="px-4 py-2 font-medium">{s.name}</td>
                  <td className="px-4 py-2 text-os-text-muted">{s.category}</td>
                  <td className="px-4 py-2 text-right tabular-nums">{s.lastSyncMinutesAgo}m ago</td>
                  <td className="px-4 py-2 text-os-text-muted">{s.metric ?? '—'}</td>
                  <td className="px-4 py-2 text-right">
                    <span className={`text-xs px-2 py-0.5 rounded-full border ${STATUS_STYLE[s.status]}`}>{s.status}</span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      <section>
        <h3 className="text-sm font-semibold mb-3">Data flows — how the systems compose</h3>
        <div className="grid gap-3 lg:grid-cols-2">
          {DATA_FLOWS.map((flow) => (
            <article key={flow.id} className="rounded-xl border border-os-border bg-white p-4 shadow-sm">
              <h4 className="text-sm font-semibold mb-2">{flow.name}</h4>
              <ol className="text-xs text-os-text-muted space-y-1">
                {flow.steps.map((step, i) => (
                  <li key={i} className="flex items-start gap-2">
                    <span className="font-medium text-os-primary tabular-nums w-5">{i + 1}.</span>
                    <span>{step}</span>
                  </li>
                ))}
              </ol>
            </article>
          ))}
        </div>
      </section>

      <div className="rounded-xl border border-os-border bg-white shadow-sm overflow-hidden">
        <div className="px-5 py-3 border-b border-os-border">
          <h3 className="text-sm font-semibold">OpenSesame products that ride on these systems</h3>
          <div className="text-xs text-os-text-muted">6 named product modules from opensesame.com.</div>
        </div>
        <ul className="divide-y divide-os-border">
          {MODULES.map((p) => (
            <li key={p.id} className="px-5 py-3 text-sm">
              <div className="flex items-baseline justify-between gap-2">
                <div className="font-medium">{p.name}</div>
                <span className="text-xs text-os-text-muted">funding: {p.fundId}</span>
              </div>
              <div className="text-xs text-os-text-muted italic mt-1">{p.notes}</div>
            </li>
          ))}
        </ul>
      </div>

      <ConnectedSystems items={CONN.systems ?? []} />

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
