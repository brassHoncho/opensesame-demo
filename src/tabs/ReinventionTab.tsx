import { useMemo } from 'react'
import {
  ResponsiveContainer,
  BarChart,
  Bar,
  CartesianGrid,
  Tooltip,
  XAxis,
  YAxis,
  Legend,
} from 'recharts'
import facilities from '../data/facilities.json'
import connectedSystems from '../data/connectedSystems.json'
import type { Facility, ConnectedSystemsByTab } from '../lib/schemas'
import { byBrand } from '../lib/metrics'
import { fmtCompact } from '../lib/format'
import SectionHeader from '../components/shared/SectionHeader'
import KpiStrip from '../components/shared/KpiStrip'
import KpiCard from '../components/shared/KpiCard'
import ChartCard from '../components/shared/ChartCard'
import ConnectedSystems from '../components/shared/ConnectedSystems'

const F = facilities as Facility[]
const CONN = connectedSystems as ConnectedSystemsByTab

const SEED_PROMPTS = [
  "What does the Workforce Reinvention Engine actually package together that Marketplace alone doesn't?",
  "Walk me through Josh Blank's published Workforce Reinvention strategy — what's the team's mandate?",
  "Compare Workforce Reinvention vs traditional implementation services — what's the moat?",
  "Show me the AI Champion onboarding funnel — where's the drop-off between weeks 2-4?",
  "How would I draft a customer-facing 30/60/90 plan for a new Workforce Reinvention enterprise rollout?",
  "Draft Josh's quarterly Workforce Reinvention progress update using today's data",
]

const PILLARS = [
  { id: 'p1', title: 'Software', description: 'Marketplace + Simon + Oro + AI Coach as the integrated tooling layer', status: 'Production' },
  { id: 'p2', title: 'Content', description: '60K-course Marketplace + Simon-generated custom content + Plus tier (Hoopis Performance Network)', status: 'Production' },
  { id: 'p3', title: 'Services', description: 'Advisory + implementation + AI Champion enablement for the enterprise transformation motion', status: 'Active' },
  { id: 'p4', title: 'AI Innovation Lab', description: 'May 14 2026 launch — agent-authored features composing on top of the Engine surface', status: 'New' },
]

const CHAMPION_ONBOARDING = [
  { id: 'o1', week: 'Week 1-2', step: 'Embed + listen — identify top 3 pain workflows per Champion', delivered: 14, dropoff: 0 },
  { id: 'o2', week: 'Week 3-4', step: 'Build first workflow — Marketplace-grounded, citation-cited, human-approved', delivered: 11, dropoff: 3 },
  { id: 'o3', week: 'Week 5-6', step: 'Ship first internal automation in production with attribution', delivered: 7, dropoff: 4 },
  { id: 'o4', week: 'Week 7-8', step: 'Measure + retro — hours saved, did the workflow stick?', delivered: 4, dropoff: 3 },
  { id: 'o5', week: 'Week 9+', step: 'Champion self-serves new workflows; forward-deployed engineer rotates', delivered: 3, dropoff: 1 },
]

export default function ReinventionTab() {
  const verticalEngagement = useMemo(() => {
    const grouped = byBrand(F)
    return grouped.sort((a, b) => b.occupancyPct - a.occupancyPct)
  }, [])
  const funnelData = CHAMPION_ONBOARDING.map(o => ({ stage: o.week, delivered: o.delivered, dropoff: o.dropoff }))

  return (
    <div className="flex flex-col gap-8">
      <SectionHeader
        title="Workforce Reinvention"
        subtitle="Josh Blank's strategy domain — the integrated software + content + services motion he publicly defined in the President/CPO Q&A. The team Sterling would join builds against this surface."
        ownedBy={{ name: 'Josh Blank', role: 'President · CPO · Co-Founder' }}
      />

      <KpiStrip>
        <KpiCard label="Pillars" value="4" caption="Software · Content · Services · Lab" />
        <KpiCard label="AI Champions onboarded" value="14" delta={4} caption="Sales · Marketing · Finance" />
        <KpiCard label="Workflows shipped" value="7" delta={2} caption="from Champion-embed work" />
        <KpiCard label="Avg time-to-first-ship" value="4.2 wk" delta={-0.8} deltaSuffix=" wk" caption="vs prior cohort" />
      </KpiStrip>

      <section>
        <h3 className="text-sm font-semibold mb-3">Workforce Reinvention Engine — 4 pillars (per Josh Blank's Q&A)</h3>
        <div className="grid gap-3 lg:grid-cols-2">
          {PILLARS.map((p) => (
            <article key={p.id} className="rounded-xl border border-os-border bg-white p-4 shadow-sm">
              <div className="flex items-baseline justify-between gap-2 mb-2">
                <h4 className="text-sm font-semibold">{p.title}</h4>
                <span className="text-xs px-2 py-0.5 rounded-full border bg-os-surface border-os-border text-os-text-muted">{p.status}</span>
              </div>
              <p className="text-xs text-os-text-muted">{p.description}</p>
            </article>
          ))}
        </div>
      </section>

      <ChartCard title="AI Champion onboarding funnel — current cohort" subtitle="14 Champions started; tracking ship cadence + drop-off. Illustrative seeded data." height={300}>
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={funnelData}>
            <CartesianGrid strokeDasharray="3 3" stroke="#ECE4DC" />
            <XAxis dataKey="stage" tickLine={false} fontSize={11} />
            <YAxis tickLine={false} fontSize={12} />
            <Tooltip />
            <Legend wrapperStyle={{ fontSize: 12 }} />
            <Bar dataKey="delivered" name="Delivered" fill="#DC4626" />
            <Bar dataKey="dropoff" name="Drop-off" fill="#FBBF24" />
          </BarChart>
        </ResponsiveContainer>
      </ChartCard>

      <div className="grid gap-6 lg:grid-cols-2">
        <div className="rounded-xl border border-os-border bg-white shadow-sm overflow-hidden">
          <div className="px-5 py-3 border-b border-os-border">
            <h3 className="text-sm font-semibold">Avg engagement by vertical</h3>
          </div>
          <ul className="divide-y divide-os-border">
            {verticalEngagement.map((v) => (
              <li key={v.brand} className="px-5 py-3 text-sm">
                <div className="flex items-baseline justify-between gap-2">
                  <div className="font-medium">{v.brand}</div>
                  <span className="text-xs text-os-text-muted">{v.count} orgs · {fmtCompact(v.units)} seats</span>
                </div>
                <div className="mt-1 flex items-center gap-3">
                  <div className="flex-1 h-1.5 rounded-full bg-os-border overflow-hidden">
                    <div className="h-full bg-os-primary" style={{ width: `${v.occupancyPct}%` }} />
                  </div>
                  <span className="text-xs font-medium tabular-nums w-12 text-right">{v.occupancyPct.toFixed(1)}</span>
                </div>
              </li>
            ))}
          </ul>
        </div>

        <div className="rounded-xl border border-os-border bg-white shadow-sm overflow-hidden">
          <div className="px-5 py-3 border-b border-os-border">
            <h3 className="text-sm font-semibold">Champion onboarding by step</h3>
          </div>
          <ul className="divide-y divide-os-border">
            {CHAMPION_ONBOARDING.map((o) => (
              <li key={o.id} className="px-5 py-3 text-sm">
                <div className="flex items-baseline justify-between gap-2">
                  <div className="font-medium">{o.week}</div>
                  <span className="text-xs text-os-text-muted tabular-nums">{o.delivered} delivered · {o.dropoff} drop</span>
                </div>
                <div className="text-xs text-os-text-muted">{o.step}</div>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <ConnectedSystems items={CONN.reinvention ?? []} />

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
