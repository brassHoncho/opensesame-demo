# OpenSesame Workforce Reinvention Workbench

> Hiring demo for the OpenSesame AI Engineer, Workforce Reinvention role.
>
> **Live:** [opensesame.sterlingmull.com](https://opensesame.sterlingmull.com)

An AI Engineer's view of [OpenSesame](https://www.opensesame.com) — the 15-year-old corporate L&D platform serving thousands of organizations with a 60,000+ course catalog across 70+ languages, which launched the [AI Innovation Lab](https://www.globenewswire.com/news-release/2026/05/14/3294983/0/en/OpenSesame-Launches-AI-Innovation-Lab-to-Redefine-How-Workforce-Development-Solutions-Are-Built.html) on May 14, 2026. Built by [Sterling Mull](https://sterlingmull.com) in hours using Claude Code as the primary build tool — matching the Lab's stated "AI agents write code and run tests" operating model.

## What's in here

- **Eight tabs** mapped to OpenSesame's operating surface: Overview, Workforce Reinvention, AI Innovation Lab, Products, Customers, Connected Systems, Roadmap, AI Champions.
- **Real public data anchored from sources** — 60,000+ courses across 70+ languages from 150+ publishers (opensesame.com); founded 2011; ~300 employees; $33.9M 2025 revenue (Latka); Series D $50M July 2021 led by JMI Equity; total funding ~$102M; 4 named co-founders (Don Spear CEO, Josh Blank President + CPO, Aaron Bridges Co-Founder/likely CTO, Tom Turnbull board) from opensesame.com + GlobeNewsWire + JMI Equity press release; 15 named public customers wired with real industry/city (Sony Electronics, Align Technology, Pechanga Resort Casino, Andrews Distributing, Pregis, McCarthy Holdings, Williston Financial Group, du, Aspen, Land O'Lakes, Toshiba, Travel + Leisure, Bridgestone, Siemens, ADT); 10 named industries; 6 named product modules (Marketplace, Simon, Oro, AI Coach, Workforce Reinvention Engine, AI Innovation Lab); Meridian LMS partner integration.
- **Streaming AI Co-Pilot** powered by Anthropic Claude via the Vercel AI SDK — per-tab system prompt assembled at request time from real OpenSesame data above. Honest about which numbers are real public data vs. illustrative seeded data — flags it explicitly on every cite.
- **Audio walkthrough** (ElevenLabs) explaining who Sterling is, the reasoning behind the demo, and how it was built.
- **Day 1 Backlog** — six evidence-based items Sterling would ship in week one, grounded in the May 14 2026 AI Innovation Lab launch PR + the JD's 30/60/90/180-day objectives + the AI Champion (Sales/Marketing/Finance) framing + the Marketplace's 60K-course retrieval surface. #1 is the Marketplace RAG citation gate — every Champion answer cites at least one course ID.
- **Eight-pillar phased roadmap** mapping the 12-month plan to the JD's 30/60/90/180-day objectives + the AI Innovation Lab cadence + the Workforce Reinvention Engine motion. Pillar 1 is RAG Foundations against the 60K-course catalog; Pillar 2 is the AI Champion workflow — the exact framing the JD names.

## Stack

React 19 · Vite 8 · TypeScript · Tailwind CSS 4 · Recharts · Vercel AI SDK · Anthropic Claude SDK · Vitest · ElevenLabs (audio walkthrough) · Vercel deploy + Cloudflare DNS.

## Build process

Cloned from the prior `foley-demo` template (same author, same hiring-demo pattern), then reskinned for OpenSesame: data layer rewritten with the 15 named customers + 4 named co-founders + OpenSesame's industries/products/funding history, schemas updated, Co-Pilot system prompt rewritten for OpenSesame context with the May 14 AI Innovation Lab + Marketplace RAG as the centerpieces, tabs rewritten for OpenSesame's operating surface, brand palette switched from Foley navy + safety-orange to OpenSesame warm orange-red + slate.

## Local dev

```bash
npm install
cp .env.example .env   # add your ANTHROPIC_API_KEY
npm run dev            # frontend only — chat API not wired in vite dev
npx vercel dev         # frontend + /api/copilot route together
npm test               # unit + schema tests
npm run build          # production build
```

## Repo structure

```
api/
  copilot.ts              # Vercel serverless function — Anthropic streaming
narration/
  walkthrough.txt         # Audio script (third-person, ~2 min)
  generate.mjs            # ElevenLabs TTS generator
public/
  walkthrough.mp3         # Generated audio (run narration/generate.mjs)
  favicon.svg
  llms.txt                # AI-discovery metadata
scripts/
  seedAccounts.mjs        # Deterministic OpenSesame customer-org seeder (121 entries, 15 named + 106 seeded)
  seededRandom.mjs        # Shared seeded PRNG
src/
  App.tsx                 # Hash-based tab router (8 OpenSesame tabs)
  data/                   # JSON data files (Zod-validated)
  lib/                    # schemas, metrics, format, copilotContext
  components/
    shell/                # TopNav, HeaderStrip, Footer, CopilotDock, WalkthroughPlayer
    shared/               # KpiCard, Leaderboard, AlertCard, ConnectedSystems, etc.
    copilot/              # ChatMessage, ChatInput, ChartBlock
  tabs/                   # 8 OpenSesame tab components
  __tests__/              # unit + schema tests (53 passing)
```

## Hi Don, Josh, Aaron

If anything here resonates, [open the chat on the live demo](https://opensesame.sterlingmull.com) and ask anything — the Co-Pilot knows OpenSesame's 60K Marketplace, the 15 named real customers, the 4 co-founders, the May 14 Lab launch trajectory, the JD-derived 8-pillar roadmap, and the Day 1 Backlog. Or reach me directly at [sterlingmull.com](https://sterlingmull.com).
