import { useState } from 'react'
import { AnimatePresence, motion, useMotionValueEvent, useScroll } from 'motion/react'
import { MenuIcon, MessageCircleIcon, UtensilsIcon } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Sheet, SheetContent, SheetTitle, SheetTrigger } from '@/components/ui/sheet'
import { site, waLink } from '@/data/site'
import { Link, usePath } from '@/lib/router'
import { cn } from '@/lib/utils'
import { Logo } from './brand'

/** Link aktif: Beranda di '/', Menu di '/menu' dan '/menu/...'. Anchor (/#...) tidak ditandai. */
const isActive = (href: string, path: string) =>
  href === '/' ? path === '/' : href === '/menu' ? path.startsWith('/menu') : false

const links = [
  { href: '/', label: 'Beranda' },
  { href: '/menu', label: 'Menu' },
  { href: '/#layanan', label: 'Layanan' },
  { href: '/#suasana', label: 'Suasana' },
  { href: '/#kunjungi', label: 'Kunjungi' },
]

export function Navbar() {
  const { scrollY } = useScroll()
  const [scrolled, setScrolled] = useState(false)
  const [showBar, setShowBar] = useState(false)
  const [open, setOpen] = useState(false)
  const path = usePath()
  useMotionValueEvent(scrollY, 'change', (y) => {
    setScrolled(y > 30)
    setShowBar(y > window.innerHeight * 0.7)
  })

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
        <nav className="mx-auto flex h-[4.5rem] max-w-7xl items-center justify-between px-4 sm:px-6" aria-label="Utama">
          <Link href="/" aria-label="Marquis, ke beranda">
            <Logo />
          </Link>
          <ul className="hidden items-center gap-9 text-sm text-marble/75 md:flex">
            {links.map((l) => (
              <li key={l.href}>
                <Link
                  href={l.href}
                  aria-current={isActive(l.href, path) ? 'page' : undefined}
                  className={cn(
                    'relative py-2 transition-colors hover:text-gold-soft after:absolute after:bottom-0 after:left-1/2 after:h-px after:-translate-x-1/2 after:bg-gold after:transition-all after:duration-300 hover:after:w-full',
                    isActive(l.href, path) ? 'text-gold-soft after:w-full' : 'after:w-0',
                  )}
                >
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
          <div className="flex items-center gap-1">
            <Button
              nativeButton={false}
              render={<a href={waLink("Halo Marquis, saya mau reservasi meja.")} target="_blank" rel="noreferrer" />}
              className="hidden h-10 rounded-full bg-gold px-5 font-semibold text-forest hover:bg-gold-soft sm:inline-flex"
            >
              Reservasi
            </Button>
            <Sheet open={open} onOpenChange={setOpen}>
              <SheetTrigger
                render={
                  <Button variant="ghost" size="icon-lg" className="text-marble hover:bg-white/10 hover:text-marble md:hidden" aria-label="Buka navigasi" />
                }
              >
                <MenuIcon className="size-5" />
              </SheetTrigger>
              <SheetContent side="right" className="w-[86%] border-l-gold/20 bg-forest p-7 text-marble">
                <SheetTitle className="sr-only">Navigasi</SheetTitle>
                <Logo />
                <ul className="mt-10 flex flex-col gap-1">
                  {links.map((l, i) => (
                    <motion.li key={l.href} initial={{ opacity: 0, x: 24 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.07 * i + 0.1 }}>
                      <Link
                        href={l.href}
                        onClick={() => setOpen(false)}
                        aria-current={isActive(l.href, path) ? 'page' : undefined}
                        className={cn('block py-2.5 font-heading text-4xl transition-colors hover:text-gold-soft', isActive(l.href, path) && 'text-gold-soft')}
                      >
                        {l.label}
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
              href={waLink('Halo Marquis, saya mau reservasi meja.')}
              target="_blank"
              rel="noreferrer"
              className="flex h-11 items-center justify-center gap-2 rounded-xl bg-gold text-sm font-semibold text-forest active:bg-gold-soft"
            >
              <MessageCircleIcon className="size-4" /> Reservasi
            </a>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
