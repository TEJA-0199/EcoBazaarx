import { Link, Outlet, useLocation } from 'react-router-dom'
import { Container } from './Container'
import { Navbar } from './Navbar'
import { BottomNav } from './BottomNav'
import { CarbonMeterBar } from './CarbonMeterBar'
import { AlternativeModal } from './AlternativeModal'
import { AiAdvisorModal } from './AiAdvisorModal'
import { ToastStack } from './ToastStack'
import { IconLeaf } from './icons'

export function Layout() {
  const location = useLocation()

  return (
    <div className="min-h-screen">
      <Navbar />

      <div className="md:hidden">
        <div className="sticky top-0 z-30 border-b border-eco-section/70 bg-eco-bg/95 backdrop-blur">
          <Container className="py-3">
            <Link to="/" className="inline-flex items-center gap-2 rounded-xl px-2 py-1 text-eco-primary lift">
              <IconLeaf className="h-5 w-5" />
              <div className="text-sm font-semibold tracking-wide">EcoBazarX</div>
            </Link>
          </Container>
        </div>
      </div>

      <main className="pb-24 pt-6 md:pb-20 lg:pb-24">
        <div key={location.pathname} className="animate-fadeIn">
          <Outlet />
        </div>
      </main>

      <CarbonMeterBar />
      <BottomNav />
      <AlternativeModal />
      <AiAdvisorModal />
      <ToastStack />
    </div>
  )
}

