import { useEffect, useState } from 'react'
import TopNav from './components/shell/TopNav'
import HeaderStrip from './components/shell/HeaderStrip'
import Footer from './components/shell/Footer'
import CopilotDock from './components/shell/CopilotDock'
import OverviewTab from './tabs/OverviewTab'
import ReinventionTab from './tabs/ReinventionTab'
import LabTab from './tabs/LabTab'
import ProductsTab from './tabs/ProductsTab'
import CustomersTab from './tabs/CustomersTab'
import SystemsTab from './tabs/SystemsTab'
import RoadmapTab from './tabs/RoadmapTab'
import ChampionsTab from './tabs/ChampionsTab'

export type TabId =
  | 'overview'
  | 'reinvention'
  | 'lab'
  | 'products'
  | 'customers'
  | 'systems'
  | 'roadmap'
  | 'champions'

const TABS: Record<TabId, () => React.ReactElement | null> = {
  overview: OverviewTab,
  reinvention: ReinventionTab,
  lab: LabTab,
  products: ProductsTab,
  customers: CustomersTab,
  systems: SystemsTab,
  roadmap: RoadmapTab,
  champions: ChampionsTab,
}

function readTabFromHash(): TabId {
  const h = window.location.hash.slice(1) as TabId
  return h in TABS ? h : 'overview'
}

export default function App() {
  const [tab, setTab] = useState<TabId>(readTabFromHash())

  useEffect(() => {
    const onHash = () => setTab(readTabFromHash())
    window.addEventListener('hashchange', onHash)
    return () => window.removeEventListener('hashchange', onHash)
  }, [])

  useEffect(() => {
    if (window.location.hash !== `#${tab}`) {
      window.location.hash = `#${tab}`
    }
  }, [tab])

  const ActiveTab = TABS[tab]

  return (
    <div className="min-h-screen flex flex-col bg-os-bg text-os-text">
      <HeaderStrip />
      <TopNav active={tab} onChange={setTab} />
      <main className="flex-1 w-full max-w-7xl mx-auto px-6 py-8 pb-40">
        <ActiveTab />
      </main>
      <Footer />
      <CopilotDock activeTab={tab} />
    </div>
  )
}
