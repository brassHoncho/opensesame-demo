import { writeFileSync } from 'node:fs'
import { fileURLToPath } from 'node:url'
import { dirname, join } from 'node:path'
import { seededRandom } from './seededRandom.mjs'

const __dirname = dirname(fileURLToPath(import.meta.url))

// US states + select international markets where OpenSesame operates (70+ languages).
const CITIES_BY_REGION = {
  CA: ['Los Angeles', 'San Diego', 'Sacramento', 'Oakland', 'San Jose', 'Fresno'],
  TX: ['Houston', 'Dallas', 'Austin', 'San Antonio', 'El Paso', 'Fort Worth'],
  FL: ['Miami', 'Tampa', 'Orlando', 'Jacksonville'],
  NY: ['New York', 'Buffalo', 'Rochester'],
  IL: ['Chicago', 'Aurora', 'Naperville'],
  WA: ['Seattle', 'Tacoma', 'Spokane'],
  GA: ['Atlanta', 'Augusta', 'Savannah'],
  NC: ['Charlotte', 'Raleigh', 'Greensboro'],
  OH: ['Columbus', 'Cleveland', 'Cincinnati'],
  PA: ['Philadelphia', 'Pittsburgh'],
  MI: ['Detroit', 'Grand Rapids'],
  MA: ['Boston', 'Worcester'],
  NJ: ['Newark', 'Jersey City'],
  CO: ['Denver', 'Colorado Springs'],
  AZ: ['Phoenix', 'Tucson'],
  MN: ['Minneapolis', 'Saint Paul'],
  OR: ['Portland', 'Eugene'],
  MO: ['Kansas City', 'Saint Louis'],
  TN: ['Nashville', 'Memphis'],
  VA: ['Richmond', 'Norfolk'],
  INT: ['London', 'Dubai', 'Singapore', 'Tokyo', 'Sydney', 'Toronto'],
}

const VERTICALS = [
  'Healthcare',
  'Financial Services',
  'Manufacturing',
  'Retail & F&B',
  'Construction',
  'Telecommunications',
  'Legal',
  'Utilities',
  'Non-Profit & Public Sector',
  'Hospitality & Leisure',
]

const NAME_FRAGMENTS = {
  'Healthcare': ['Beacon Health Systems', 'Cypress Medical Group', 'Northstar Healthcare', 'Summit Dental Partners', 'Capitol Medical Network'],
  'Financial Services': ['Cardinal Financial Partners', 'Beacon Wealth Advisors', 'Summit Capital Group', 'Cornerstone Trust', 'Crestline Insurance Co'],
  'Manufacturing': ['Anvil Manufacturing', 'Stoneworks Industrial', 'Cardinal Manufacturing', 'Continental Industrial', 'Beacon Manufacturing Co'],
  'Retail & F&B': ['Sun Belt Foodservice', 'Northstar Retail', 'Cardinal Foodservice', 'Pacific Retail Group', 'Continental Foodservice'],
  'Construction': ['Anvil Construction', 'Stoneridge Builders', 'Crestline Construction', 'Granite Build Co', 'Helix Construction Group'],
  'Telecommunications': ['Continental Communications', 'Cardinal Telecom', 'Pacific Network Services', 'Summit Communications'],
  'Legal': ['Crestline Legal Partners', 'Cornerstone Law Group', 'Beacon Legal Services'],
  'Utilities': ['Cascade Utilities', 'Riverbend Power', 'Summit Utility Services', 'Continental Energy'],
  'Non-Profit & Public Sector': ['Cardinal Foundation', 'Beacon Public Services', 'Summit Community Services'],
  'Hospitality & Leisure': ['Sun Belt Hospitality', 'Pacific Resort Group', 'Continental Hospitality'],
}

const STATUSES = ['active', 'active', 'active', 'active', 'active', 'expansion', 'at-risk']

const NAMED_CUSTOMERS = [
  { name: 'Sony Electronics', vertical: 'Manufacturing', state: 'CA', city: 'San Diego', seats: 14000, completionRate: 88, simonCourses: 312, monthsCustomer: 48, status: 'expansion' },
  { name: 'Align Technology', vertical: 'Healthcare', state: 'AZ', city: 'Tempe', seats: 6200, completionRate: 92, simonCourses: 184, monthsCustomer: 32, status: 'expansion' },
  { name: 'Pechanga Resort Casino', vertical: 'Hospitality & Leisure', state: 'CA', city: 'Temecula', seats: 4300, completionRate: 90, simonCourses: 124, monthsCustomer: 28, status: 'active' },
  { name: 'Andrews Distributing', vertical: 'Retail & F&B', state: 'TX', city: 'Dallas', seats: 1200, completionRate: 86, simonCourses: 64, monthsCustomer: 38, status: 'active' },
  { name: 'Pregis', vertical: 'Manufacturing', state: 'IL', city: 'Deerfield', seats: 3100, completionRate: 84, simonCourses: 112, monthsCustomer: 24, status: 'active' },
  { name: 'McCarthy Holdings', vertical: 'Construction', state: 'MO', city: 'Saint Louis', seats: 5800, completionRate: 91, simonCourses: 168, monthsCustomer: 36, status: 'active' },
  { name: 'Williston Financial Group', vertical: 'Financial Services', state: 'OR', city: 'Portland', seats: 1850, completionRate: 89, simonCourses: 92, monthsCustomer: 22, status: 'expansion' },
  { name: 'du', vertical: 'Telecommunications', state: 'INT', city: 'Dubai', seats: 7200, completionRate: 85, simonCourses: 220, monthsCustomer: 18, status: 'expansion' },
  { name: 'Aspen', vertical: 'Healthcare', state: 'CO', city: 'Aspen', seats: 980, completionRate: 87, simonCourses: 48, monthsCustomer: 30, status: 'active' },
  { name: "Land O'Lakes", vertical: 'Manufacturing', state: 'MN', city: 'Arden Hills', seats: 9400, completionRate: 88, simonCourses: 260, monthsCustomer: 56, status: 'active' },
  { name: 'Toshiba', vertical: 'Manufacturing', state: 'INT', city: 'Tokyo', seats: 18000, completionRate: 84, simonCourses: 420, monthsCustomer: 44, status: 'active' },
  { name: 'Travel + Leisure', vertical: 'Hospitality & Leisure', state: 'FL', city: 'Orlando', seats: 11200, completionRate: 86, simonCourses: 340, monthsCustomer: 26, status: 'active' },
  { name: 'Bridgestone', vertical: 'Manufacturing', state: 'TN', city: 'Nashville', seats: 24000, completionRate: 87, simonCourses: 580, monthsCustomer: 64, status: 'active' },
  { name: 'Siemens', vertical: 'Manufacturing', state: 'INT', city: 'Munich', seats: 32000, completionRate: 89, simonCourses: 740, monthsCustomer: 72, status: 'active' },
  { name: 'ADT', vertical: 'Telecommunications', state: 'FL', city: 'Boca Raton', seats: 19500, completionRate: 85, simonCourses: 380, monthsCustomer: 40, status: 'active' },
]

function pickWeighted(arr, rand) {
  return arr[Math.floor(rand() * arr.length)]
}

const accounts = []
const rand = seededRandom(20260514)
let id = 0

for (const c of NAMED_CUSTOMERS) {
  accounts.push({
    id: `acct-${++id}`,
    name: `${c.name} — ${c.city}`,
    city: c.city,
    state: c.state,
    brand: c.vertical,
    units: c.seats,
    occupancyPct: c.completionRate,
    monthlyRevenue: c.seats * 8 + 200,
    leadToRentalPct: c.monthsCustomer,
    climateControlPct: c.simonCourses,
    status: c.status,
  })
}

const REGION_WEIGHTS = {
  CA: 0.10, TX: 0.09, FL: 0.07, NY: 0.07, IL: 0.06,
  WA: 0.05, GA: 0.05, NC: 0.05, OH: 0.04, PA: 0.04,
  MI: 0.03, MA: 0.03, NJ: 0.03, CO: 0.03, AZ: 0.03,
  MN: 0.02, OR: 0.02, MO: 0.02, TN: 0.02, VA: 0.02,
  INT: 0.13,
}

const SEEDED_COUNT = 106

function pickRegion(rand) {
  const r = rand()
  let cum = 0
  for (const [region, weight] of Object.entries(REGION_WEIGHTS)) {
    cum += weight
    if (r < cum) return region
  }
  return 'TX'
}

for (let i = 0; i < SEEDED_COUNT; i++) {
  const region = pickRegion(rand)
  const city = pickWeighted(CITIES_BY_REGION[region], rand)
  const vertical = pickWeighted(VERTICALS, rand)
  const nameFrag = pickWeighted(NAME_FRAGMENTS[vertical], rand)
  const seats = 80 + Math.floor(rand() * 12000)
  const completionRate = 65 + Math.round(rand() * 30)
  const simonCourses = Math.floor(8 + rand() * 320)
  const monthsCustomer = Math.floor(rand() * 60)
  const status = pickWeighted(STATUSES, rand)
  const suffix = vertical === 'Hospitality & Leisure' || vertical === 'Retail & F&B' ? '' : ' Inc'

  accounts.push({
    id: `acct-${++id}`,
    name: `${nameFrag}${suffix} — ${city}`,
    city,
    state: region,
    brand: vertical,
    units: seats,
    occupancyPct: completionRate,
    monthlyRevenue: seats * 8 + 200,
    leadToRentalPct: monthsCustomer,
    climateControlPct: simonCourses,
    status,
  })
}

const outPath = join(__dirname, '..', 'src', 'data', 'facilities.json')
writeFileSync(outPath, JSON.stringify(accounts, null, 2))
console.log(`Wrote ${accounts.length} OpenSesame customer orgs to ${outPath}`)
