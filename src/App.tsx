import { MotionConfig } from 'motion/react'
import { Hero } from '@/components/site/Hero'
import { MenuSection } from '@/components/site/MenuSection'
import { Navbar } from '@/components/site/Navbar'
import { Signature } from '@/components/site/Signature'
import { Spaces } from '@/components/site/Spaces'
import { Footer, Visit } from '@/components/site/Visit'

export default function App() {
  return (
    <MotionConfig reducedMotion="user">
      <a href="#menu" className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:rounded-full focus:bg-gold focus:px-4 focus:py-2 focus:text-forest">
        Langsung ke menu
      </a>
      <Navbar />
      <main>
        <Hero />
        <Signature />
        <MenuSection />
        <Spaces />
        <Visit />
      </main>
      <Footer />
    </MotionConfig>
  )
}
