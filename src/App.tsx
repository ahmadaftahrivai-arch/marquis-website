import { MotionConfig } from 'motion/react'
import { Hero } from '@/components/site/Hero'
import { Navbar } from '@/components/site/Navbar'
import { Signature } from '@/components/site/Signature'
import { Reviews } from '@/components/site/Reviews'
import { Services } from '@/components/site/Services'
import { Spaces } from '@/components/site/Spaces'
import { Footer, Visit } from '@/components/site/Visit'
import { useTitle, usePath } from '@/lib/router'
import { CategoryPage } from '@/pages/CategoryPage'
import { MenuHero } from '@/pages/MenuHero'

function Home() {
  useTitle('Marquis Coffee & Eatery · Sumber, Cirebon')
  return (
    <>
      <Hero />
      <Signature />
      <Services />
      <Spaces />
      <Reviews />
      <Visit />
    </>
  )
}

export default function App() {
  const path = usePath().replace(/\/+$/, '') || '/'
  const cat = path.match(/^\/menu\/([\w-]+)$/)?.[1]
  const page = path === '/menu' ? 'menu' : cat ? 'category' : 'home'

  return (
    <MotionConfig reducedMotion="user">
      <Navbar />
      <main>
        {page === 'home' && <Home />}
        {page === 'menu' && <MenuHero />}
        {page === 'category' && <CategoryPage key={cat} id={cat!} />}
      </main>
      {page !== 'menu' && <Footer />}
    </MotionConfig>
  )
}
