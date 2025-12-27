'use client'

import { Hero } from '@/components/sections/Hero'
import { StatsSection } from '@/components/sections/StatsSection'
import { DepartmentsSection } from '@/components/sections/DepartmentsSection'
import { NewsSection } from '@/components/sections/NewsSection'
import { EventsSection } from '@/components/sections/EventsSection'
import { CTASection } from '@/components/sections/CTASection'
import { Navigation } from '@/components/layout/Navigation'
import { Footer } from '@/components/layout/Footer'

export default function HomePage() {
  return (
    <div className="min-h-screen">
      <Navigation />
      <main>
        <Hero />
        <StatsSection />
        <DepartmentsSection />
        <NewsSection />
        <EventsSection />
        <CTASection />
      </main>
      <Footer />
    </div>
  )
}