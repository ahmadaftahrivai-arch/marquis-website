import { lazy, Suspense, useEffect } from 'react'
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

// halaman selain beranda dimuat terpisah (code splitting)
const load = {
  menu: () => import('@/pages/MenuHero'),
  category: () => import('@/pages/CategoryPage'),
  services: () => import('@/pages/ServicesPage'),
  gallery: () => import('@/pages/GalleryPage'),
  contact: () => import('@/pages/ContactPage'),
}
const MenuHero = lazy(() => load.menu().then((m) => ({ default: m.MenuHero })))
const CategoryPage = lazy(() => load.category().then((m) => ({ default: m.CategoryPage })))
const ServicesPage = lazy(() => load.services().then((m) => ({ default: m.ServicesPage })))
const GalleryPage = lazy(() => load.gallery().then((m) => ({ default: m.GalleryPage })))
const ContactPage = lazy(() => load.contact().then((m) => ({ default: m.ContactPage })))

/** Setelah halaman pertama tampil, muat halaman lain diam-diam supaya pindah halaman instan. */
function usePrefetchPages() {
  useEffect(() => {
    const run = () => Object.values(load).forEach((f) => f())
    const w = window as Window & { requestIdleCallback?: (cb: () => void) => number }
    const id = setTimeout(() => (w.requestIdleCallback ? w.requestIdleCallback(run) : run()), 2500)
    return () => clearTimeout(id)
  }, [])
}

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
  usePrefetchPages()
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
        <Suspense fallback={<div className="min-h-svh bg-forest" />}>
        {page === 'home' && <Home />}
        {page === 'menu' && <MenuHero />}
        {page === 'category' && <CategoryPage key={cat} id={cat!} />}
        {page === 'services' && <ServicesPage />}
        {page === 'gallery' && <GalleryPage />}
        {page === 'contact' && <ContactPage />}
        </Suspense>
      </main>
      {page !== 'menu' && <Footer />}
    </MotionConfig>
  )
}
