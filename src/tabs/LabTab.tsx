import { useMemo } from 'react'
import {
  ResponsiveContainer,
  LineChart,
  Line,
  CartesianGrid,
  Tooltip,
  XAxis,
  YAxis,
  Legend,
} from 'recharts'
import connectedSystems from '../data/connectedSystems.json'
import type { ConnectedSystemsByTab } from '../lib/schemas'
import { seededRandom } from '../lib/seededRandom'
import SectionHeader from '../components/shared/SectionHeader'
import KpiStrip from '../components/shared/KpiStrip'
import KpiCard from '../components/shared/KpiCard'
import ChartCard from '../components/shared/ChartCard'
import ConnectedSystems from '../components/shared/ConnectedSystems'

const CONN = connectedSystems as ConnectedSystemsByTab

const SEED_PROMPTS = [
  "Walk me through the Lab's concept-to-beta cadence — what's the 3-week loop look like in practice?",
  "How would the eval framework integrate without slowing the 18-day avg?",
  "Compare agent-authored code review against human review — where do the gates land?",
  "Show me the Lab feature shipping log — which classes ship fastest?",
  "What's the right cost-monitoring posture for Lab features as agent volume grows?",
  "Draft Aaron's Lab retrospective using the first 30 days of data",
]

const LAB_FEATURES = [
  { id: 'l1', name: 'Champion sales-prep brief generator', stage: 'Beta', daysToConceptToBeta: 16, owner: 'Sales Champion + Lab' },
  { id: 'l2', name: 'Marketplace search relevance tuner', stage: 'Beta', daysToConceptToBeta: 14, owner: 'Lab' },
  { id: 'l3', name: 'Simon multi-language batch QA agent', stage: 'Beta', daysToConceptToBeta: 19, owner: 'Lab + Simon team' },
  { id: 'l4', name: 'Customer health-score drift detector', stage: 'Beta', daysToConceptToBeta: 18, owner: 'Lab + CS' },
  { id: 'l5', name: 'AI Champion onboarding helper', stage: 'In Build', daysToConceptToBeta: 12, owner: 'WR + Lab' },
  { id: 'l6', name: 'Oro role-graph builder', stage: 'In Build', daysToConceptToBeta: 8, owner: 'Lab + Oro' },
  { id: 'l7', name: 'Compliance evidence packet assembler', stage: 'In Build', daysToConceptToBeta: 6, owner: 'Lab + CS' },
  { id: 'l8', name: 'Pricing tier recommender for new customer', stage: 'Concept', daysToConceptToBeta: 2, owner: 'Lab + Sales' },
]

function buildVelocitySeries() {
  const rand = seededRandom(20260514)
  const weeks = ['Wk 1', 'Wk 2', 'Wk 3', 'Wk 4', 'Wk 5', 'Wk 6', 'Wk 7', 'Wk 8', 'Wk 9', 'Wk 10', 'Wk 11', 'Wk 12']
  let cumulative = 0
  return weeks.map((w) => {
    const shipped = Math.round(1 + rand() * 1.5)
    cumulative += shipped
    return {
      week: w,
      shipped,
      cumulative,
    }
  })
}

const STAGE_PILL: Record<string, string> = {
  'Beta': 'bg-emerald-50 text-emerald-700 border-emerald-200',
  'In Build': 'bg-sky-50 text-sky-700 border-sky-200',
  'Concept': 'bg-amber-50 text-amber-700 border-amber-200',
}

export default function LabTab() {
  const velocity = useMemo(() => buildVelocitySeries(), [])
  const avgDays = Math.round(LAB_FEATURES.filter(f => f.stage === 'Beta').reduce((s, f) => s + f.daysToConceptToBeta, 0) / 4)

  return (
    <div className="flex flex-col gap-8">
      <SectionHeader
        title="AI Innovation Lab — Austin"
        subtitle="Aaron Bridges' domain — launched May 14, 2026 (GlobeNewsWire). 'AI-native model where intelligent agents write code and run tests; features from concept to beta in 3 weeks.' This is the cadence the AI Engineer joins on day 1."
        ownedBy={{ name: 'Aaron Bridges', role: 'Co-Founder · Likely CTO' }}
      />

      <KpiStrip>
        <KpiCard label="Launched" value="May 14 2026" delta={0.0} caption="real — GlobeNewsWire" />
        <KpiCard label="Concept-to-beta avg" value={`${avgDays} days`} delta={-3.0} deltaSuffix=" days" caption="vs 21-day target — illustrative" />
        <KpiCard label="Features in beta" value="4" delta={2} caption="last 30 days" />
        <KpiCard label="Features in build" value="3" delta={1} caption="agent + human collab" />
      </KpiStrip>

      <ChartCard title="Lab velocity — weekly shipping + cumulative" subtitle="Since the May 14 launch. Illustrative seeded data; production would pull from internal ship-tracker." height={300}>
        <ResponsiveContainer width="100%" height="100%">
          <LineChart data={velocity}>
            <CartesianGrid strokeDasharray="3 3" stroke="#ECE4DC" />
            <XAxis dataKey="week" tickLine={false} fontSize={11} />
            <YAxis tickLine={false} fontSize={12} />
            <Tooltip />
            <Legend wrapperStyle={{ fontSize: 12 }} />
            <Line type="monotone" dataKey="shipped" stroke="#DC4626" strokeWidth={2.5} dot name="Shipped that week" />
            <Line type="monotone" dataKey="cumulative" stroke="#1F2937" strokeWidth={2} dot={false} name="Cumulative" />
          </LineChart>
        </ResponsiveContainer>
      </ChartCard>

      <div className="rounded-xl border border-os-border bg-white shadow-sm overflow-hidden">
        <div className="px-5 py-3 border-b border-os-border">
          <h3 className="text-sm font-semibold">Lab feature pipeline — agent-authored + human-reviewed</h3>
          <div className="text-xs text-os-text-muted">Every feature pairs an AI Innovation Lab engineer with the Workforce Reinvention or product team that owns the surface. Day-count = concept-to-beta calendar days.</div>
        </div>
        <ul className="divide-y divide-os-border">
          {LAB_FEATURES.map((f) => (
            <li key={f.id} className="px-5 py-3 text-sm">
              <div className="flex items-baseline justify-between gap-2 mb-1">
                <span className="font-medium">{f.name}</span>
                <span className={`text-xs px-2 py-0.5 rounded-full border ${STAGE_PILL[f.stage]}`}>{f.stage}</span>
              </div>
              <div className="text-xs text-os-text-muted flex gap-3">
                <span>{f.daysToConceptToBeta} days {f.stage === 'Concept' ? 'in' : 'to beta'}</span>
                <span>·</span>
                <span>{f.owner}</span>
              </div>
            </li>
          ))}
        </ul>
      </div>

      <section className="rounded-xl border border-os-primary/30 bg-orange-50/40 p-5">
        <h3 className="text-base font-semibold text-os-primary mb-2">Why the eval framework matters now</h3>
        <p className="text-sm text-os-text-muted mb-2">
          The agent-authored test pattern is a strong start but per-prompt regression evals against a golden customer-scenario set don't appear publicly yet. Day 1 Backlog item #2 wires that in — golden set of 100 real Champion + customer queries with verified correct outcomes, regression test every Lab feature before each beta ship.
        </p>
        <p className="text-xs text-os-text-muted">
          The JD names 'engineering rigor through Test-Driven Development (TDD), CI/CD automation, infrastructure-as-code practices' as a 90-day deliverable. The Lab is the right surface to ship that against first.
        </p>
      </section>

      <ConnectedSystems items={CONN.lab ?? []} />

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
