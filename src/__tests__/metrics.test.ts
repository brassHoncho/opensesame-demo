import { describe, it, expect } from 'vitest'
import type { Facility, Fund, ConstructionProject } from '../lib/schemas'
import {
  networkOccupancy,
  networkRevenue,
  totalUnits,
  topNByOccupancy,
  bottomNByOccupancy,
  byBrand,
  byState,
  fundDeployedDollars,
  totalAUM,
  totalMezzOutstanding,
  constructionCapexSpent,
} from '../lib/metrics'

const FAC = (overrides: Partial<Facility>): Facility => ({
  id: 'f1', name: 'Test Org', city: 'X', state: 'CA',
  brand: 'Manufacturing',
  units: 1000, occupancyPct: 88, monthlyRevenue: 8200,
  leadToRentalPct: 24, climateControlPct: 64, status: 'active',
  ...overrides,
})

const FUND = (overrides: Partial<Fund>): Fund => ({
  id: 'tier1', name: 'Test Round', vintage: '2021',
  raised: 0, deployedPct: 50, irr: 0, noi: 0,
  distributionsPaid: 0, mezzOutstanding: 0, status: 'active', notes: '',
  ...overrides,
})

const PROJECT = (overrides: Partial<ConstructionProject>): ConstructionProject => ({
  id: 'p1', name: 'Test Module', city: 'X', state: 'Cross-customer',
  fundId: 'operating-cash', stage: 'active',
  units: 0, capexBudget: 0, capexSpent: 0,
  occupancyPct: 0, expectedCO: 'Active', notes: '',
  ...overrides,
})

describe('networkOccupancy (completion-rate avg)', () => {
  it('weights by units (seats)', () => {
    const facs = [
      FAC({ units: 100, occupancyPct: 100 }),
      FAC({ units: 300, occupancyPct: 60 }),
    ]
    expect(networkOccupancy(facs)).toBe(70)
  })
  it('returns 0 for empty input', () => {
    expect(networkOccupancy([])).toBe(0)
  })
})

describe('networkRevenue + totalUnits', () => {
  it('sums correctly', () => {
    const facs = [FAC({ monthlyRevenue: 1000, units: 50 }), FAC({ monthlyRevenue: 2000, units: 100 })]
    expect(networkRevenue(facs)).toBe(3000)
    expect(totalUnits(facs)).toBe(150)
  })
})

describe('topN / bottomN by completion rate', () => {
  const facs = [
    FAC({ id: 'a', occupancyPct: 95 }),
    FAC({ id: 'b', occupancyPct: 72 }),
    FAC({ id: 'c', occupancyPct: 85 }),
  ]
  it('topN returns sorted desc', () => {
    expect(topNByOccupancy(facs, 2).map(f => f.id)).toEqual(['a', 'c'])
  })
  it('bottomN returns sorted asc', () => {
    expect(bottomNByOccupancy(facs, 2).map(f => f.id)).toEqual(['b', 'c'])
  })
})

describe('byBrand + byState (verticals + regions for OpenSesame)', () => {
  const facs = [
    FAC({ brand: 'Manufacturing', state: 'CA', units: 100, occupancyPct: 90, monthlyRevenue: 1000 }),
    FAC({ brand: 'Manufacturing', state: 'CA', units: 200, occupancyPct: 80, monthlyRevenue: 2000 }),
    FAC({ brand: 'Healthcare', state: 'AZ', units: 150, occupancyPct: 92, monthlyRevenue: 1500 }),
  ]
  it('groups by vertical', () => {
    const grouped = byBrand(facs)
    expect(grouped.find(g => g.brand === 'Manufacturing')?.count).toBe(2)
    expect(grouped.find(g => g.brand === 'Healthcare')?.count).toBe(1)
  })
  it('groups by region', () => {
    const grouped = byState(facs)
    expect(grouped.find(g => g.state === 'CA')?.units).toBe(300)
    expect(grouped.find(g => g.state === 'AZ')?.units).toBe(150)
  })
})

describe('funding metrics (reusing fund shape)', () => {
  it('fundDeployedDollars math holds', () => {
    expect(fundDeployedDollars(FUND({ raised: 50000000, deployedPct: 50 }))).toBe(25000000)
  })
  it('totalAUM sums raised', () => {
    expect(totalAUM([FUND({ raised: 1000 }), FUND({ raised: 2000 })])).toBe(3000)
  })
  it('totalMezzOutstanding sums mezz', () => {
    expect(totalMezzOutstanding([FUND({ mezzOutstanding: 500 }), FUND({ mezzOutstanding: 1500 })])).toBe(2000)
  })
})

describe('module metrics (reusing construction shape)', () => {
  it('constructionCapexSpent sums', () => {
    expect(constructionCapexSpent([PROJECT({ capexSpent: 100 }), PROJECT({ capexSpent: 200 })])).toBe(300)
  })
})
