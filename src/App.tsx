import { useEffect, useState } from 'react'
import { Navigate, Route, Routes, useLocation } from 'react-router'
import { ChatDock } from '@/components/ChatDock'
import { IntroOverlay } from '@/components/IntroOverlay'
import { SiteFooter } from '@/components/SiteFooter'
import { SiteHeader } from '@/components/SiteHeader'
import Work from '@/pages/Work'
import About from '@/pages/About'
import { PasswordGate } from '@/components/PasswordGate'
import { sapCaseStudy, theLastPlayCaseStudy } from '@/data/content'
import SapCaseStudy from '@/pages/SapCaseStudy'

function ScrollToTop() {
  const { pathname } = useLocation()
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior })
  }, [pathname])
  return null
}

export default function App() {
  const [chatOpen, setChatOpen] = useState(false)
  const location = useLocation()

  return (
    <div className="flex min-h-dvh flex-col">
      <ScrollToTop />
      <SiteHeader />
      <main key={location.pathname} className="page-enter flex-1">
        <Routes location={location}>
          <Route path="/" element={<Work />} />
          <Route
            path="/work/sap"
            element={
              <PasswordGate>
                <SapCaseStudy cs={sapCaseStudy} />
              </PasswordGate>
            }
          />
          <Route path="/work/the-last-play" element={<SapCaseStudy cs={theLastPlayCaseStudy} />} />
          {/* Playground temporarily hidden — its route redirects to Work via the catch-all below */}
          <Route path="/about" element={<About />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </main>
      <SiteFooter />
      {location.pathname === '/' && <IntroOverlay />}
      <ChatDock open={chatOpen} onOpenChange={setChatOpen} />
    </div>
  )
}
