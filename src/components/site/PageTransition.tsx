import { AnimatePresence, motion } from 'motion/react'
import { categories } from '@/data/menu'
import { useT } from '@/lib/i18n'
import { commitPath, endTransition, useTransitionLayer } from '@/lib/router'
import { Bird } from './brand'

const ease = [0.76, 0, 0.24, 1] as const

const names: Record<string, { id: string; en: string }> = {
  '/': { id: 'Beranda', en: 'Home' },
  '/menu': { id: 'Menu', en: 'Menu' },
  '/layanan': { id: 'Layanan', en: 'Services' },
  '/galeri': { id: 'Galeri', en: 'Gallery' },
  '/kontak': { id: 'Kontak', en: 'Contact' },
}

/**
 * Tirai antarhalaman, dibuat semirip tirai pembuka:
 * naik menutup layar (0,6 dtk) → diam sejenak memperlihatkan nama halaman sementara halaman
 * baru dirender di belakangnya (0,35 dtk) → terangkat dengan kurva yang sama seperti pembuka (0,9 dtk).
 */
export function PageTransition() {
  const t = useT()
  const { phase, target } = useTransitionLayer()
  const path = target.replace(/\/+$/, '') || '/'
  const cat = categories.find((c) => path === `/menu/${c.id}`)
  const label = cat ? t(cat.label) : t(names[path] ?? names['/'])

  return (
    <AnimatePresence>
      {phase !== 'idle' && (
        <motion.div
          key="page-curtain"
          aria-hidden
          initial={{ y: '100%' }}
          animate={{ y: phase === 'cover' ? '0%' : '-100%' }}
          transition={phase === 'cover' ? { duration: 0.6, ease } : { duration: 0.9, ease, delay: 0.35 }}
          style={{ willChange: 'transform' }}
          onAnimationComplete={() => (phase === 'cover' ? commitPath() : endTransition())}
          className="fixed inset-0 z-[65] flex items-center justify-center bg-forest text-marble"
        >
          <span className="absolute inset-x-0 top-0 h-px bg-gold/60" />
          <motion.div
            initial={{ opacity: 0, scale: 0.85, y: 10 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1], delay: 0.3 }}
            className="flex flex-col items-center"
          >
            <Bird className="h-10 w-auto text-gold" />
            <span className="mt-3 font-heading text-[clamp(2.4rem,7vw,4.5rem)] leading-none text-gold-soft italic">{label}</span>
          </motion.div>
          <span className="absolute inset-x-0 bottom-0 h-px bg-gold/60" />
        </motion.div>
      )}
    </AnimatePresence>
  )
}
