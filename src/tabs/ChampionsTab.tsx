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
  "Walk me through the Sales AI Champion 'segment by training mix' workflow — what does it ground against?",
  "How does the Marketing Champion's brand-voice + compliance check actually work?",
  "What's the Finance Champion's ROI-on-Marketplace calculator audit trail look like?",
  "Compare the 3 Champion roles — where's the leverage highest?",
  "How does an internal CS variance investigator agent compose with Champion workflows?",
  "Draft Aaron's quarterly AI Champion enablement update using today's data",
]

const EMBED_ROTATIONS = [
  { id: 'r1', team: 'Sales AI Champion', weekRange: 'Weeks 1-8', shipsExpected: 'Account-prep brief (Marketplace + Oro grounding) · Customer training-usage retro · Expansion-opportunity surfacer', owner: 'Bobby Schmidt area + Sales pod', status: 'planned' },
  { id: 'r2', team: 'Marketing AI Champion', weekRange: 'Weeks 9-18', shipsExpected: 'Segment-aware email drafter · Brand-voice + compliance check · Cohort campaign retro', owner: 'Marketing leadership + Champion', status: 'planned' },
  { id: 'r3', team: 'Finance AI Champion', weekRange: 'Weeks 19-28', shipsExpected: 'ROI-on-Marketplace calculator · Bottoms-up forecast helper · Seat-count drift detector', owner: 'Finance + Champion', status: 'planned' },
  { id: 'r4', team: 'Workforce Reinvention CS', weekRange: 'Weeks 29-40', shipsExpected: 'Customer variance investigator (Pechanga pattern) · QBR helper for enterprise (Sony, Toshiba, Bridgestone) · Proactive at-risk outreach', owner: 'CS pod', status: 'planned' },
  { id: 'r5', team: 'AI Innovation Lab', weekRange: 'Weeks 41-52', shipsExpected: 'Per-prompt eval framework · Lab observability layer · Cost-monitoring dashboards', owner: 'Aaron Bridges + Lab', status: 'planned' },
]

const INTERNAL_AGENTS = [
  { id: 'a1', name: 'Sales Champion · Account Prep Brief', team: 'Sales', purpose: 'Auto-draft brief from Salesforce + Marketplace usage + Oro skill-gap signal', evalPassRate: 88, callsToday: 84, status: 'pilot' },
  { id: 'a2', name: 'Marketing Champion · Segment Email', team: 'Marketing', purpose: 'Segment-aware draft with brand voice + compliance check', evalPassRate: 91, callsToday: 42, status: 'pilot' },
  { id: 'a3', name: 'Finance Champion · ROI Calculator', team: 'Finance', purpose: 'Marketplace ROI calc with assumption disclosure + audit trail', evalPassRate: 94, callsToday: 18, status: 'pilot' },
  { id: 'a4', name: 'CS · Customer Variance Investigator', team: 'Customer Success', purpose: 'Detects compliance / completion variance → assembles evidence packet → drafts CS comm', evalPassRate: 92, callsToday: 128, status: 'shadow' },
  { id: 'a5', name: 'CS · Enterprise QBR Helper', team: 'Customer Success', purpose: 'Sony, Toshiba, Bridgestone, ADT — auto-summarize usage + drafts QBR deck', evalPassRate: 87, callsToday: 12, status: 'pilot' },
  { id: 'a6', name: 'Lab · Eval Regression Runner', team: 'AI Innovation Lab', purpose: 'Every Lab-shipped feature regression-tested against golden customer scenarios', evalPassRate: 96, callsToday: 48, status: 'shadow' },
]

const STATUS_PILL: Record<string, string> = {
  production: 'bg-emerald-50 text-emerald-700 border-emerald-200',
  shadow: 'bg-sky-50 text-sky-700 border-sky-200',
  pilot: 'bg-amber-50 text-amber-700 border-amber-200',
  planned: 'bg-slate-100 text-slate-700 border-slate-200',
}

function buildAgentSpendSeries() {
  const rand = seededRandom(20260514)
  const days = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun']
  return days.map((d) => ({
    day: d,
    cs: Math.round(2_400 + rand() * 800),
    sales: Math.round(1_200 + rand() * 400),
    marketing: Math.round(800 + rand() * 300),
    finance: Math.round(400 + rand() * 200),
    lab: Math.round(900 + rand() * 300),
  }))
}

export default function ChampionsTab() {
  const spendData = useMemo(() => buildAgentSpendSeries(), [])

  return (
    <div className="flex flex-col gap-8">
      <SectionHeader
        title="AI Champions · Forward-Deployed Builder"
        subtitle="The JD's headline framing: embedded with non-technical AI Champions in Sales, Marketing, and Finance. 2-week embed → 4-week build → 2-week measure → document handoff. Internal agents compose against the same tool registry as Lab features."
        ownedBy={{ name: 'Aaron Bridges', role: 'Co-Founder · Likely CTO' }}
      />

      <KpiStrip>
        <KpiCard label="Internal agents live" value="6" caption="2 shadow · 4 pilot" />
        <KpiCard label="Daily agent actions" value="332" delta={42.0} deltaSuffix="% WoW" caption="across teams — illustrative" />
        <KpiCard label="Blended eval pass rate" value="91%" delta={1.4} caption="weighted by call volume" />
        <KpiCard label="Champion rotation plan" value="5 teams" caption="12-month embed" />
      </KpiStrip>

      <ChartCard title="Agent token spend by team — last 7 days" subtitle="Per-team cost attribution. CS dominates (variance investigator runs constantly). Illustrative." height={300}>
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={spendData}>
            <CartesianGrid strokeDasharray="3 3" stroke="#ECE4DC" />
            <XAxis dataKey="day" tickLine={false} fontSize={12} />
            <YAxis tickLine={false} fontSize={12} tickFormatter={(v) => `${v}k`} />
            <Tooltip />
            <Legend wrapperStyle={{ fontSize: 12 }} />
            <Bar dataKey="cs" stackId="a" fill="#DC4626" name="Customer Success" />
            <Bar dataKey="sales" stackId="a" fill="#1F2937" name="Sales" />
            <Bar dataKey="marketing" stackId="a" fill="#0EA5E9" name="Marketing" />
            <Bar dataKey="finance" stackId="a" fill="#10B981" name="Finance" />
            <Bar dataKey="lab" stackId="a" fill="#A78BFA" name="Lab" />
          </BarChart>
        </ResponsiveContainer>
      </ChartCard>

      <section>
        <h3 className="text-sm font-semibold mb-3">Forward-deployed embed rotation — 12 months</h3>
        <div className="grid gap-3 lg:grid-cols-2">
          {EMBED_ROTATIONS.map((r) => (
            <article key={r.id} className="rounded-xl border border-os-border bg-white p-4 shadow-sm">
              <div className="flex items-baseline justify-between gap-2 mb-2">
                <h4 className="text-sm font-semibold">{r.team}</h4>
                <span className={`text-xs px-2 py-0.5 rounded-full border ${STATUS_PILL[r.status]}`}>{r.status}</span>
              </div>
              <div className="text-xs text-os-text-muted mb-2">{r.weekRange} · led by {r.owner}</div>
              <div className="text-xs text-os-text-muted italic border-t border-os-border pt-2">
                Ships expected: {r.shipsExpected}
              </div>
            </article>
          ))}
        </div>
      </section>

      <div className="rounded-xl border border-os-border bg-white shadow-sm overflow-hidden">
        <div className="px-5 py-3 border-b border-os-border">
          <h3 className="text-sm font-semibold">Internal agents — for OpenSesame teams, alongside Champions</h3>
          <div className="text-xs text-os-text-muted">Every agent uses the same MCP-style tool registry. Same audit log. Same eval framework. Pattern I've shipped 4+ times.</div>
        </div>
        <ul className="divide-y divide-os-border">
          {INTERNAL_AGENTS.map((a) => (
            <li key={a.id} className="px-5 py-3 text-sm">
              <div className="flex items-baseline justify-between gap-2 mb-1">
                <span className="font-medium">{a.name}</span>
                <span className={`text-xs px-2 py-0.5 rounded-full border ${STATUS_PILL[a.status]}`}>{a.status}</span>
              </div>
              <div className="text-xs text-os-text-muted">{a.purpose}</div>
              <div className="text-xs text-os-text-muted mt-1 flex gap-3">
                <span className="font-medium">{a.team}</span>
                <span>Eval: {a.evalPassRate}%</span>
                <span>Calls today: {a.callsToday}</span>
              </div>
            </li>
          ))}
        </ul>
      </div>

      <ConnectedSystems items={CONN.champions ?? []} />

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
