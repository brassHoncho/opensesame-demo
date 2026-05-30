import { useState } from 'react'

const WHY_TEXT = `I'm Sterling Mull. I built this in response to the AI Engineer, Workforce Reinvention post. Your JD reads as a forward-deployed builder who embeds with non-technical AI Champions in Sales, Marketing, and Finance — and ships production-grade RAG against your 60,000-course Marketplace. That's exactly the work I've been doing for the last three years across MCP servers, agentic websites, and tailored hiring demos like this one. Before that, fifteen years operating real e-commerce businesses — the kind of org-as-customer your AI Champions serve.

This demo is structured as the dashboard I'd actually ship in week one. The data is real where the data is public: the 60K+ Marketplace catalog across 70+ languages from 150+ publishers, the May 14 2026 AI Innovation Lab launch in Austin ('AI agents write code and run tests, concept to beta in 3 weeks'), the four named co-founders (Don, Josh, Aaron, Tom) from opensesame.com + JMI Equity press release + GlobeNewsWire, the 15 named public customers (Sony, Align, Pechanga, Andrews, Pregis, McCarthy, Williston, du, Aspen, Land O'Lakes, Toshiba, Travel + Leisure, Bridgestone, Siemens, ADT), the 6 product modules (Marketplace, Simon, Oro, AI Coach, Workforce Reinvention Engine, AI Innovation Lab), the 3 funding rounds totaling ~$102M with JMI Equity's $50M Series D in July 2021. Per-customer seats, today's alerts, and the AI Champions architecture details are illustrative seeded data — flagged honestly when the Co-Pilot cites them.

The Day 1 Backlog under Roadmap is what I'd push in the first two weeks. Item #1 — citation-gated Marketplace RAG — is exactly the kind of work the JD asks for: business-team-embedded, evidence-grounded, ship-the-fix-not-the-research. The 8-pillar roadmap maps to JD responsibilities (30/60/90/180-day objectives) + the AI Innovation Lab cadence + the Workforce Reinvention Engine motion.

If this resonates: hi Don, Josh, Aaron — let's talk. sterlingmull.com`

export default function Footer() {
  const [open, setOpen] = useState(false)

  return (
    <footer className="mt-auto border-t border-os-border bg-os-surface">
      <div className="max-w-7xl mx-auto px-6 py-6 flex flex-wrap items-center gap-4 text-xs text-os-text-muted">
        <span>
          Built by{' '}
          <a href="https://sterlingmull.com" className="text-os-primary hover:underline font-medium">
            Sterling Mull
          </a>{' '}
          for OpenSesame's AI Engineer, Workforce Reinvention role
        </span>
        <span aria-hidden>·</span>
        <span>Claude Sonnet 4.6</span>
        <span aria-hidden>·</span>
        <span>Vercel AI SDK</span>
        <span aria-hidden>·</span>
        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          className="text-os-primary hover:underline font-medium"
        >
          ← Why I built this
        </button>
      </div>

      {open && (
        <div className="border-t border-os-border bg-white">
          <div className="max-w-7xl mx-auto px-6 py-6 text-sm text-os-text whitespace-pre-line leading-relaxed">
            {WHY_TEXT}
          </div>
        </div>
      )}
    </footer>
  )
}
