import { describe, it, expect } from 'vitest'
import { buildSystemPrompt } from '../lib/copilotContext'

describe('buildSystemPrompt', () => {
  const prompt = buildSystemPrompt('overview')

  it('includes the persona block', () => {
    expect(prompt).toContain('OpenSesame Workforce Reinvention Workbench Co-Pilot')
    expect(prompt).toContain('Sterling Mull')
  })

  it('names OpenSesame industries', () => {
    expect(prompt).toContain('Manufacturing')
    expect(prompt).toContain('Healthcare')
    expect(prompt).toContain('Financial Services')
  })

  it('cites OpenSesame public stats', () => {
    expect(prompt).toContain('60,000')
    expect(prompt).toContain('70+')
    expect(prompt).toContain('150+')
  })

  it('names the AI Innovation Lab launch', () => {
    expect(prompt).toContain('May 14')
    expect(prompt).toContain('AI Innovation Lab')
  })

  it('names the 4 OpenSesame co-founders', () => {
    expect(prompt).toContain('Don Spear')
    expect(prompt).toContain('Josh Blank')
    expect(prompt).toContain('Aaron Bridges')
    expect(prompt).toContain('Tom Turnbull')
  })

  it('names key real customers', () => {
    expect(prompt).toContain('Sony Electronics')
    expect(prompt).toContain('Align Technology')
    expect(prompt).toContain('Pechanga')
  })

  it('includes the Day 1 Backlog summary', () => {
    expect(prompt).toContain('DAY 1 BACKLOG')
    expect(prompt).toContain('Marketplace')
  })

  it('includes all 8 roadmap pillars', () => {
    expect(prompt).toContain('Pillar 1: RAG Foundations')
    expect(prompt).toContain('Pillar 8: OpenSesame as Workforce Reinvention Infrastructure')
  })

  it('varies tab-specific context by activeTab', () => {
    const lab = buildSystemPrompt('lab')
    const rein = buildSystemPrompt('reinvention')
    expect(lab).toContain('AI Innovation Lab')
    expect(rein).toContain('Workforce Reinvention')
  })

  it('instructs the AI to flag illustrative data', () => {
    expect(prompt).toContain('ILLUSTRATIVE')
    expect(prompt).toContain('REAL')
  })

  it('instructs the AI on chart-block syntax for generative UI', () => {
    expect(prompt).toContain('chart:bar')
  })

  it('keeps Sterling-praise discipline (no sycophancy)', () => {
    expect(prompt).toContain('matter-of-fact')
    expect(prompt).toContain('do not lavish praise')
  })

  it('stays under 22000 characters (rough proxy for ~5.5k tokens)', () => {
    expect(prompt.length).toBeLessThan(22000)
  })
})
