import { MotionConfig } from 'motion/react'
import { Cursor } from '@/components/site/Cursor'
import { Hero } from '@/components/site/Hero'
import { Navbar } from '@/components/site/Navbar'
import { PageTransition } from '@/components/site/PageTransition'
import { Signature } from '@/components/site/Signature'
import { Reviews } from '@/components/site/Reviews'
import { Services } from '@/components/site/Services'
import { GalleryPreview } from '@/components/site/Spaces'
import { Footer, VisitBand } from '@/components/site/Visit'
import { useTitle, usePath } from '@/lib/router'
import { CategoryPage } from '@/pages/CategoryPage'
import { ContactPage } from '@/pages/ContactPage'
import { GalleryPage } from '@/pages/GalleryPage'
import { MenuHero } from '@/pages/MenuHero'
import { ServicesPage } from '@/pages/ServicesPage'

function Home() {
  useTitle('Marquis Coffee & Eatery · Sumber, Cirebon')
  return (
    <>
      <Hero />
      <Signature />
      <Services />
      <GalleryPreview />
      <Reviews />
      <VisitBand />
    </>
  )
}

export default function App() {
  const path = usePath().replace(/\/+$/, '') || '/'
  const cat = path.match(/^\/menu\/([\w-]+)$/)?.[1]
  const pages: Record<string, string> = { '/menu': 'menu', '/layanan': 'services', '/galeri': 'gallery', '/kontak': 'contact' }
  const page = pages[path] ?? (cat ? 'category' : 'home')

  return (
    <MotionConfig reducedMotion="user">
      <Cursor />
      <PageTransition />
      <Navbar />
      <main>
        {page === 'home' && <Home />}
        {page === 'menu' && <MenuHero />}
        {page === 'category' && <CategoryPage key={cat} id={cat!} />}
        {page === 'services' && <ServicesPage />}
        {page === 'gallery' && <GalleryPage />}
        {page === 'contact' && <ContactPage />}
      </main>
      {page !== 'menu' && <Footer />}
    </MotionConfig>
  )
}
