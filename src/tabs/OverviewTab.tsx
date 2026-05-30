import { useMemo, useState } from 'react'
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
import facilities from '../data/facilities.json'
import alerts from '../data/alerts.json'
import leads from '../data/leads.json'
import type { Facility, Alert, Lead } from '../lib/schemas'
import {
  networkOccupancy,
  totalUnits,
  topNByOccupancy,
  bottomNByOccupancy,
  byBrand,
} from '../lib/metrics'
import { fmtCompact, fmtRelativeTime } from '../lib/format'
import { seededRandom } from '../lib/seededRandom'
import SectionHeader from '../components/shared/SectionHeader'
import KpiStrip from '../components/shared/KpiStrip'
import KpiCard from '../components/shared/KpiCard'
import ChartCard from '../components/shared/ChartCard'
import Leaderboard from '../components/shared/Leaderboard'
import AlertCard from '../components/shared/AlertCard'

const F = facilities as Facility[]
const A = alerts as Alert[]
const L = leads as Lead[]

const VERTICAL_COLORS: Record<string, string> = {
  'Manufacturing': '#DC4626',
  'Healthcare': '#1F2937',
  'Financial Services': '#0EA5E9',
  'Hospitality & Leisure': '#A78BFA',
  'Telecommunications': '#10B981',
}

const SEED_PROMPTS = [
  'Walk me through the AI Innovation Lab trajectory — 11 features shipped in 30 days, what comes next?',
  'Show me the catalog refresh lag alert — how do we keep Marketplace freshness under SLA?',
  'Compare named customer engagement: Sony vs Align Technology vs Pechanga',
  'Which fleet customers... I mean orgs are showing variance dips and need proactive CS?',
  'How would I structure a Sales AI Champion workflow that grounds against the 60K-course catalog?',
  'Draft Aaron\'s weekly AI ops update using today\'s data',
]

type DayPoint = { day: number } & Record<string, number>

function buildSimonSeries(facilities: Facility[]): DayPoint[] {
  const days = 30
  const baselineByVertical = byBrand(facilities).reduce<Record<string, number>>((acc, b) => {
    acc[b.brand] = b.units / 60 // seats / 60 = rough daily Simon course generation proxy
    return acc
  }, {})
  const series: DayPoint[] = []
  const rand = seededRandom(20260514)
  for (let i = 0; i < days; i++) {
    const point: DayPoint = { day: i + 1 } as DayPoint
    for (const [vertical, baseline] of Object.entries(baselineByVertical)) {
      const variance = 0.85 + rand() * 0.3
      point[vertical] = Math.round(baseline * variance * 6)
    }
    series.push(point)
  }
  return series
}

export default function OverviewTab() {
  const [enabledVerticals, setEnabledVerticals] = useState<Record<string, boolean>>(
    Object.fromEntries(Object.keys(VERTICAL_COLORS).map(v => [v, true]))
  )

  const data = useMemo(() => buildSimonSeries(F), [])
  const avgCompletion = useMemo(() => networkOccupancy(F), [])
  const totalSeats = useMemo(() => totalUnits(F), [])
  const topScored = useMemo(() => topNByOccupancy(F, 10), [])
  const bottomScored = useMemo(() => bottomNByOccupancy(F, 10), [])
  const recentApps = useMemo(() => [...L].sort((a, b) => a.minutesAgo - b.minutesAgo), [])

  return (
    <div className="flex flex-col gap-8">
      <SectionHeader
        title="OpenSesame Network Overview"
        subtitle="60,000+ courses · 70+ languages · 150+ publishers · Founded 2011 · AI Innovation Lab launched May 14 2026 · $33.9M 2025 revenue · ~300 employees"
      />

      <KpiStrip>
        <KpiCard
          label="Course catalog"
          value="60K+"
          delta={0.0}
          caption="opensesame.com — 150+ publishers"
        />
        <KpiCard
          label="Languages"
          value="70+"
          delta={0.0}
          caption="real — Simon course translation"
        />
        <KpiCard
          label="Years operating"
          value="15"
          delta={0.0}
          caption="real — founded 2011"
        />
        <KpiCard
          label="AI Innovation Lab"
          value="May 14"
          delta={0.0}
          caption="real — 2026 GlobeNewsWire"
        />
      </KpiStrip>

      <KpiStrip>
        <KpiCard
          label="Customer orgs (view)"
          value={F.length.toString()}
          delta={2.4}
          caption="15 named + 106 illustrative"
        />
        <KpiCard
          label="Seats under mgmt"
          value={fmtCompact(totalSeats)}
          delta={3.1}
          caption="illustrative — anchor to Marketplace"
        />
        <KpiCard
          label="Avg completion rate"
          value={avgCompletion.toFixed(1)}
          delta={0.6}
          caption="across the demo view"
        />
        <KpiCard
          label="Simon courses today"
          value="8,412"
          delta={28.0}
          deltaSuffix="% WoW"
          caption="illustrative — generation pipeline"
        />
      </KpiStrip>

      <ChartCard
        title="Daily Simon course generation — by vertical"
        subtitle="Last 30 days · toggle verticals to isolate. Illustrative seeded data."
        filters={
          <div className="flex flex-wrap items-center gap-1.5">
            {Object.keys(enabledVerticals).map((vertical) => (
              <button
                key={vertical}
                type="button"
                onClick={() =>
                  setEnabledVerticals((s) => ({ ...s, [vertical]: !s[vertical] }))
                }
                className={`px-2 py-1 text-xs rounded-full border transition-colors ${
                  enabledVerticals[vertical]
                    ? 'border-os-text bg-os-text text-white'
                    : 'border-os-border text-os-text-muted'
                }`}
              >
                {vertical}
              </button>
            ))}
          </div>
        }
        height={340}
      >
        <ResponsiveContainer width="100%" height="100%">
          <LineChart data={data}>
            <CartesianGrid strokeDasharray="3 3" stroke="#ECE4DC" />
            <XAxis dataKey="day" tickLine={false} fontSize={12} />
            <YAxis tickFormatter={(v) => fmtCompact(v as number)} tickLine={false} fontSize={12} />
            <Tooltip />
            <Legend wrapperStyle={{ fontSize: 12 }} />
            {Object.entries(VERTICAL_COLORS).map(([vertical, color]) =>
              enabledVerticals[vertical] ? (
                <Line
                  key={vertical}
                  type="monotone"
                  dataKey={vertical}
                  stroke={color}
                  strokeWidth={2}
                  dot={false}
                />
              ) : null,
            )}
          </LineChart>
        </ResponsiveContainer>
      </ChartCard>

      <div className="grid gap-6 lg:grid-cols-2">
        <Leaderboard
          title="Top 10 customer orgs by completion"
          tone="up"
          rows={topScored.map((f, i) => ({
            rank: i + 1,
            name: f.name,
            subtitle: `${f.city}, ${f.state} · ${f.brand}`,
            metricLabel: f.occupancyPct.toFixed(0),
            delta: 0.4 + i * 0.05,
          }))}
        />
        <Leaderboard
          title="Bottom 10 customer orgs (variance watchlist)"
          tone="down"
          rows={bottomScored.map((f, i) => ({
            rank: i + 1,
            name: f.name,
            subtitle: `${f.city}, ${f.state} · ${f.brand}`,
            metricLabel: f.occupancyPct.toFixed(0),
            delta: -(0.8 - i * 0.05),
          }))}
        />
      </div>

      <section>
        <h3 className="text-sm font-semibold mb-3">Active alerts</h3>
        <div className="grid gap-3 md:grid-cols-2">
          {A.map((a) => (
            <AlertCard
              key={a.id}
              severity={a.severity}
              message={a.message}
              timestampMinutesAgo={a.timestampMinutesAgo}
              tab={a.tab}
              askPrompt={a.askPrompt}
            />
          ))}
        </div>
      </section>

      <section>
        <h3 className="text-sm font-semibold mb-3">Recent customer activity</h3>
        <div className="rounded-xl border border-os-border bg-white shadow-sm divide-y divide-os-border">
          {recentApps.map((lead) => (
            <div key={lead.id} className="px-4 py-3 flex flex-col md:flex-row md:items-center gap-1 md:gap-4 text-sm">
              <span className="text-xs text-os-text-muted w-20 shrink-0 tabular-nums">
                {fmtRelativeTime(lead.minutesAgo)}
              </span>
              <span className="text-xs px-2 py-0.5 rounded-full bg-os-surface border border-os-border text-os-text-muted shrink-0">
                {lead.channel}
              </span>
              <span className="flex-1">{lead.inquiry}</span>
              <span className="text-xs text-os-text-muted">→ {lead.routing}</span>
            </div>
          ))}
        </div>
      </section>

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
