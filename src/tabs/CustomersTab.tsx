import { useMemo } from 'react'
import facilities from '../data/facilities.json'
import connectedSystems from '../data/connectedSystems.json'
import type { Facility, ConnectedSystemsByTab } from '../lib/schemas'
import { byBrand, byState } from '../lib/metrics'
import { fmtCompact } from '../lib/format'
import SectionHeader from '../components/shared/SectionHeader'
import KpiStrip from '../components/shared/KpiStrip'
import KpiCard from '../components/shared/KpiCard'
import ConnectedSystems from '../components/shared/ConnectedSystems'

const F = facilities as Facility[]
const CONN = connectedSystems as ConnectedSystemsByTab

const NAMED_CUSTOMER_NAMES = new Set([
  'Sony Electronics', 'Align Technology', 'Pechanga Resort Casino', 'Andrews Distributing',
  'Pregis', 'McCarthy Holdings', 'Williston Financial Group', 'du',
  'Aspen', "Land O'Lakes", 'Toshiba', 'Travel + Leisure', 'Bridgestone', 'Siemens', 'ADT',
])

const SEED_PROMPTS = [
  "Walk me through Align Technology's 217% participation lift — what made it work?",
  "Compare Sony Electronics (manufacturing, 14K seats) to Toshiba (manufacturing, 18K, intl) — different motions?",
  "Which named customers are at-risk and need proactive CS outreach this week?",
  "Show me Pechanga's 90%+ compliance story — Pregis hit it too?",
  "How would the Williston Financial $78K-savings story translate to other financial-services customers?",
  "Draft Don's quarterly enterprise account update using today's view",
]

const STATUS_PILL: Record<string, string> = {
  active: 'bg-emerald-50 text-emerald-700 border-emerald-200',
  expansion: 'bg-sky-50 text-sky-700 border-sky-200',
  'at-risk': 'bg-red-50 text-red-700 border-red-200',
  'paid-off': 'bg-slate-100 text-slate-700 border-slate-200',
  delinquent: 'bg-red-50 text-red-700 border-red-200',
}

export default function CustomersTab() {
  const named = useMemo(() =>
    F.filter(f => {
      const base = f.name.split(' — ')[0]
      return NAMED_CUSTOMER_NAMES.has(base)
    })
  , [])
  const verticals = useMemo(() => byBrand(F).sort((a, b) => b.units - a.units), [])
  const states = useMemo(() => byState(F).sort((a, b) => b.count - a.count), [])
  const totalSeats = F.reduce((s, f) => s + f.units, 0)

  return (
    <div className="flex flex-col gap-8">
      <SectionHeader
        title="Customers"
        subtitle="Don Spear — OpenSesame's customer base. 15 named real customers from opensesame.com/case-studies + homepage logos, wired with their real industry + city. 106 illustrative seeded orgs across 10 industries."
        ownedBy={{ name: 'Don Spear', role: 'CEO · Co-Founder' }}
      />

      <KpiStrip>
        <KpiCard label="Total customers" value="thousands" delta={0.0} caption="real — opensesame.com phrasing" />
        <KpiCard label="In demo view" value={F.length.toString()} delta={2.4} caption="15 named + 106 seeded" />
        <KpiCard label="Seats under mgmt" value={fmtCompact(totalSeats)} delta={3.1} caption="illustrative aggregate" />
        <KpiCard label="Trustpilot equivalent" value="G2 + LT Awards" delta={0.0} caption="Best Support · Top 50 Education · Gold" />
      </KpiStrip>

      <div className="rounded-xl border border-os-border bg-white shadow-sm overflow-hidden">
        <div className="px-5 py-3 border-b border-os-border">
          <h3 className="text-sm font-semibold">Named real customers — from opensesame.com/case-studies + homepage</h3>
          <div className="text-xs text-os-text-muted">15 named customers wired with real industry + city. Seat counts, completion rates, and Simon-course-generation counts are illustrative — real values would come from internal warehouses.</div>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="text-left text-xs uppercase tracking-wide text-os-text-muted border-b border-os-border">
                <th className="px-4 py-2">Customer</th>
                <th className="px-4 py-2">Vertical</th>
                <th className="px-4 py-2 text-right">Seats</th>
                <th className="px-4 py-2 text-right">Completion %</th>
                <th className="px-4 py-2 text-right">Simon courses</th>
                <th className="px-4 py-2 text-right">Months</th>
                <th className="px-4 py-2 text-right">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-os-border">
              {named.map((a) => (
                <tr key={a.id}>
                  <td className="px-4 py-2 font-medium truncate max-w-[260px]">{a.name}</td>
                  <td className="px-4 py-2 text-os-text-muted">{a.brand}</td>
                  <td className="px-4 py-2 text-right tabular-nums">{a.units.toLocaleString()}</td>
                  <td className="px-4 py-2 text-right tabular-nums">{a.occupancyPct}</td>
                  <td className="px-4 py-2 text-right tabular-nums">{a.climateControlPct}</td>
                  <td className="px-4 py-2 text-right tabular-nums">{a.leadToRentalPct}mo</td>
                  <td className="px-4 py-2 text-right">
                    <span className={`text-xs px-2 py-0.5 rounded-full border ${STATUS_PILL[a.status]}`}>{a.status}</span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        <div className="rounded-xl border border-os-border bg-white shadow-sm overflow-hidden">
          <div className="px-5 py-3 border-b border-os-border">
            <h3 className="text-sm font-semibold">Vertical mix — 10 industries</h3>
          </div>
          <ul className="divide-y divide-os-border">
            {verticals.map((v) => (
              <li key={v.brand} className="px-5 py-3 text-sm">
                <div className="flex items-baseline justify-between gap-2">
                  <div className="font-medium">{v.brand}</div>
                  <span className="text-xs text-os-text-muted">{v.count} orgs · {fmtCompact(v.units)} seats</span>
                </div>
              </li>
            ))}
          </ul>
        </div>

        <div className="rounded-xl border border-os-border bg-white shadow-sm overflow-hidden">
          <div className="px-5 py-3 border-b border-os-border">
            <h3 className="text-sm font-semibold">Geographic concentration — top regions</h3>
          </div>
          <ul className="divide-y divide-os-border">
            {states.slice(0, 12).map((r) => (
              <li key={r.state} className="px-5 py-3 text-sm">
                <div className="flex items-baseline justify-between gap-2">
                  <div className="font-medium">{r.state}{r.state === 'INT' && <span className="text-xs text-os-text-muted ml-2">international (UK, UAE, JP, SG, AU, CA, DE)</span>}</div>
                  <span className="text-xs text-os-text-muted">{r.count} orgs · {fmtCompact(r.units)} seats</span>
                </div>
                <div className="mt-1 h-1.5 rounded-full bg-os-border overflow-hidden">
                  <div className="h-full bg-os-primary" style={{ width: `${Math.min((r.count / Math.max(...states.map(s => s.count))) * 100, 100)}%` }} />
                </div>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <ConnectedSystems items={CONN.customers ?? []} />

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
