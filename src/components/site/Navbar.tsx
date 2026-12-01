import { useEffect, useState } from 'react'
import { AnimatePresence, motion, useMotionValueEvent, useScroll } from 'motion/react'
import { MenuIcon, MessageCircleIcon, UtensilsIcon } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Sheet, SheetContent, SheetTitle, SheetTrigger } from '@/components/ui/sheet'
import { site, waLink } from '@/data/site'
import { Link, usePath } from '@/lib/router'
import { setLang, useLang, useT } from '@/lib/i18n'
import { cn } from '@/lib/utils'
import { Logo } from './brand'

/** Section beranda yang punya link di navbar (urut dari atas). */
const SECTIONS = ['layanan', 'suasana', 'ulasan', 'kunjungi'] as const

/** Section yang sedang terlihat: yang bagian atasnya sudah melewati 40% tinggi layar. */
function currentSection() {
  const line = window.innerHeight * 0.4
  let cur = 'top'
  for (const id of SECTIONS) {
    const el = document.getElementById(id)
    if (el && el.getBoundingClientRect().top <= line) cur = id
  }
  // di ujung halaman, tandai section terakhir
  if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 4) cur = SECTIONS[SECTIONS.length - 1]
  return cur
}

/** Link aktif: Menu di /menu/*; di beranda mengikuti section yang terlihat (Ulasan tak punya link: tak ada yang ditandai). */
const isActive = (href: string, path: string, section: string) => {
  if (href === '/menu') return path.startsWith('/menu')
  if (path !== '/') return false
  if (href === '/') return section === 'top'
  return href === `/#${section}`
}

const links = [
  { href: '/', label: { id: 'Beranda', en: 'Home' } },
  { href: '/menu', label: { id: 'Menu', en: 'Menu' } },
  { href: '/#layanan', label: { id: 'Layanan', en: 'Services' } },
  { href: '/#suasana', label: { id: 'Suasana', en: 'Ambience' } },
  { href: '/#kunjungi', label: { id: 'Kunjungi', en: 'Visit' } },
]

/** Tombol ganti bahasa ID | EN dengan penanda yang bergeser. */
function LangSwitch({ className }: { className?: string }) {
  const lang = useLang()
  return (
    <div role="group" aria-label="Bahasa / Language" className={cn('relative flex rounded-full border border-marble/20 p-0.5 text-xs font-semibold', className)}>
      {(['id', 'en'] as const).map((l) => (
        <button
          key={l}
          onClick={() => setLang(l)}
          aria-pressed={lang === l}
          className={cn('relative h-7 w-9 rounded-full uppercase transition-colors', lang === l ? 'text-forest' : 'text-marble/70 hover:text-marble')}
        >
          {lang === l && <motion.span layoutId="lang-pill" className="absolute inset-0 rounded-full bg-gold-soft" transition={{ type: 'spring', stiffness: 500, damping: 36 }} />}
          <span className="relative">{l}</span>
        </button>
      ))}
    </div>
  )
}

export function Navbar() {
  const t = useT()
  const wa = waLink(t('Halo Marquis, saya mau reservasi meja.', 'Hi Marquis, I would like to book a table.'))
  const { scrollY } = useScroll()
  const [scrolled, setScrolled] = useState(false)
  const [showBar, setShowBar] = useState(false)
  const [open, setOpen] = useState(false)
  const path = usePath()
  const [section, setSection] = useState('top')
  useMotionValueEvent(scrollY, 'change', (y) => {
    setScrolled(y > 30)
    setShowBar(y > window.innerHeight * 0.7)
    if (path === '/') setSection(currentSection())
  })
  // hitung ulang saat pindah halaman / setelah lompat ke anchor
  useEffect(() => {
    if (path !== '/') return
    const id = setTimeout(() => setSection(currentSection()), 500)
    setSection(currentSection())
    return () => clearTimeout(id)
  }, [path])

  return (
    <>
      <motion.header
        initial={{ y: -90, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1], delay: 0.15 }}
        className={cn(
          'fixed inset-x-0 top-0 z-40 transition-[background-color,box-shadow,backdrop-filter] duration-500',
          scrolled ? 'bg-forest/85 shadow-[0_1px_0_rgb(217_164_65/0.18)] backdrop-blur-xl' : 'bg-transparent',
        )}
      >
        <nav className="mx-auto flex h-[4.5rem] max-w-7xl items-center justify-between px-4 sm:px-6" aria-label={t('Utama', 'Main')}>
          <Link href="/" aria-label={t('Marquis, ke beranda', 'Marquis, home')}>
            <Logo />
          </Link>
          <ul className="hidden items-center gap-9 text-sm text-marble/75 md:flex">
            {links.map((l) => (
              <li key={l.href}>
                <Link
                  href={l.href}
                  aria-current={isActive(l.href, path, section) ? 'page' : undefined}
                  className={cn(
                    'relative py-2 transition-colors hover:text-gold-soft after:absolute after:bottom-0 after:left-1/2 after:h-px after:-translate-x-1/2 after:bg-gold after:transition-all after:duration-300 hover:after:w-full',
                    isActive(l.href, path, section) ? 'text-gold-soft after:w-full' : 'after:w-0',
                  )}
                >
                  {t(l.label)}
                </Link>
              </li>
            ))}
          </ul>
          <div className="flex items-center gap-2">
            <LangSwitch />
            <Button
              nativeButton={false}
              render={<a href={wa} target="_blank" rel="noreferrer" />}
              className="hidden h-10 rounded-full bg-gold px-5 font-semibold text-forest hover:bg-gold-soft sm:inline-flex"
            >
              {t('Reservasi', 'Book a table')}
            </Button>
            <Sheet open={open} onOpenChange={setOpen}>
              <SheetTrigger
                render={
                  <Button variant="ghost" size="icon-lg" className="text-marble hover:bg-white/10 hover:text-marble md:hidden" aria-label={t('Buka navigasi', 'Open navigation')} />
                }
              >
                <MenuIcon className="size-5" />
              </SheetTrigger>
              <SheetContent side="right" className="w-[86%] border-l-gold/20 bg-forest p-7 text-marble">
                <SheetTitle className="sr-only">{t('Navigasi', 'Navigation')}</SheetTitle>
                <Logo />
                <ul className="mt-10 flex flex-col gap-1">
                  {links.map((l, i) => (
                    <motion.li key={l.href} initial={{ opacity: 0, x: 24 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.07 * i + 0.1 }}>
                      <Link
                        href={l.href}
                        onClick={() => setOpen(false)}
                        aria-current={isActive(l.href, path, section) ? 'page' : undefined}
                        className={cn('block py-2.5 font-heading text-4xl transition-colors hover:text-gold-soft', isActive(l.href, path, section) && 'text-gold-soft')}
                      >
                        {t(l.label)}
                      </Link>
                    </motion.li>
                  ))}
                </ul>
                <div className="mt-auto space-y-1 text-sm text-marble/60">
                  <p>{site.address}</p>
                  <p>{site.area}</p>
                </div>
              </SheetContent>
            </Sheet>
          </div>
        </nav>
      </motion.header>

      {/* bar aksi cepat di HP: jempol langsung sampai */}
      <AnimatePresence>
        {showBar && path !== '/menu' && (
          <motion.div
            initial={{ y: 100 }}
            animate={{ y: 0 }}
            exit={{ y: 100 }}
            transition={{ type: 'spring', stiffness: 380, damping: 34 }}
            className="fixed inset-x-3 bottom-3 z-40 grid grid-cols-2 gap-2 rounded-2xl border border-gold/25 bg-forest/90 p-2 shadow-2xl shadow-black/40 backdrop-blur-xl md:hidden"
            style={{ paddingBottom: 'max(0.5rem, env(safe-area-inset-bottom))' }}
          >
            <Link href="/menu" className="flex h-11 items-center justify-center gap-2 rounded-xl text-sm font-medium text-marble active:bg-white/10">
              <UtensilsIcon className="size-4 text-gold" /> Menu
            </Link>
            <a
              href={wa}
              target="_blank"
              rel="noreferrer"
              className="flex h-11 items-center justify-center gap-2 rounded-xl bg-gold text-sm font-semibold text-forest active:bg-gold-soft"
            >
              <MessageCircleIcon className="size-4" /> {t('Reservasi', 'Book a table')}
            </a>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
