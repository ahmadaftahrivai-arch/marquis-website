import { useCallback, useEffect, useState } from 'react'
import { AnimatePresence, motion, useReducedMotion, type PanInfo } from 'motion/react'
import { ArrowLeftIcon, ArrowRightIcon } from 'lucide-react'
import { categories } from '@/data/menu'
import { Link, useTitle } from '@/lib/router'
import { cn } from '@/lib/utils'

/** Foto sampul tiap kategori di slider (potongan asli dari buku menu). */
const covers: Record<string, string> = {
  kopi: '/food/mont-blanc.webp',
  'non-kopi': '/food/milk-based-group.webp',
  camilan: '/food/mix-platter.webp',
  manis: '/food/classic-tiramisu.webp',
  nusantara: '/food/iga-sapi-bakar.webp',
  asian: '/food/beef-kway-teow.webp',
  western: '/food/spaghetti-carbonara.webp',
}

export const slides = categories.filter((c) => covers[c.id]).map((c) => ({ ...c, hero: covers[c.id] }))

const ease = [0.16, 1, 0.3, 1] as const

export function MenuHero() {
  useTitle('Menu · Marquis Coffee & Eatery')
  const reduce = useReducedMotion()
  const [[index, dir], setState] = useState<[number, number]>(() => {
    const fromHash = slides.findIndex((s) => `#${s.id}` === window.location.hash)
    return [fromHash >= 0 ? fromHash : slides.findIndex((s) => s.id === 'nusantara'), 0]
  })
  const go = useCallback((d: number) => setState(([i]) => [(i + d + slides.length) % slides.length, d]), [])
  const goTo = (i: number) => setState(([cur]) => [i, i > cur ? 1 : -1])
  const slide = slides[index]

  // simpan kategori aktif di URL supaya tombol kembali mendarat di slide yang sama
  useEffect(() => {
    history.replaceState(null, '', `/menu#${slide.id}`)
  }, [slide.id])

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'ArrowRight') go(1)
      if (e.key === 'ArrowLeft') go(-1)
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [go])

  const onDragEnd = (_: unknown, info: PanInfo) => {
    if (info.offset.x < -60 || info.velocity.x < -400) go(1)
    else if (info.offset.x > 60 || info.velocity.x > 400) go(-1)
  }

  const thumbs = [1, 2, 3, 4].map((k) => slides[(index + k) % slides.length])

  return (
    <section className="relative isolate h-svh min-h-[560px] overflow-hidden bg-forest text-marble" aria-roledescription="carousel" aria-label="Kategori menu">
      {/* latar: versi buram dari foto aktif memberi warna suasana tiap kategori */}
      <AnimatePresence initial={false}>
        <motion.div
          key={slide.id + '-bg'}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 1.2 }}
          className="absolute inset-0 -z-20"
        >
          <img src={slide.hero} alt="" className="size-full scale-125 object-cover opacity-45 blur-3xl saturate-150" />
        </motion.div>
      </AnimatePresence>
      <div className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_center,transparent_0%,rgb(7_42_33/0.55)_55%,rgb(7_42_33/0.95)_100%)]" />

      {/* piring + nama kategori */}
      <motion.div
        drag={reduce ? false : 'x'}
        dragConstraints={{ left: 0, right: 0 }}
        dragElastic={0.18}
        onDragEnd={onDragEnd}
        className="absolute inset-0 flex cursor-grab items-center justify-center active:cursor-grabbing"
      >
        <AnimatePresence initial={false} custom={dir} mode="popLayout">
          <motion.img
            key={slide.id}
            src={slide.hero}
            alt=""
            draggable={false}
            custom={dir}
            variants={{
              enter: (d: number) => ({ x: d >= 0 ? '60vw' : '-60vw', rotate: d >= 0 ? 70 : -70, opacity: 0, scale: 0.8 }),
              center: { x: 0, rotate: 0, opacity: 1, scale: 1 },
              exit: (d: number) => ({ x: d >= 0 ? '-60vw' : '60vw', rotate: d >= 0 ? -70 : 70, opacity: 0, scale: 0.8 }),
            }}
            initial={reduce ? false : 'enter'}
            animate="center"
            exit="exit"
            transition={{ duration: 1, ease }}
            className="plate-shadow pointer-events-none max-h-[62svh] w-[min(88vw,40rem)] object-contain select-none"
          />
        </AnimatePresence>
      </motion.div>

      <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center px-4 text-center">
        <AnimatePresence mode="wait" initial={false}>
          <motion.div key={slide.id} className="flex flex-col items-center">
            <h1 className="overflow-hidden pb-[0.12em] font-heading text-[clamp(2.9rem,12vw,10.5rem)] leading-[0.95] font-medium tracking-tight [text-shadow:0_6px_40px_rgb(0_0_0/0.45)]">
              <motion.span
                className="block"
                initial={reduce ? false : { y: '105%' }}
                animate={{ y: 0 }}
                exit={{ y: '-105%' }}
                transition={{ duration: 0.7, ease }}
              >
                {slide.label}
              </motion.span>
            </h1>
            <motion.div
              initial={reduce ? false : { opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.5, delay: 0.25 }}
              className="pointer-events-auto mt-5"
            >
              <Link
                href={`/menu/${slide.id}`}
                className="inline-flex h-11 items-center rounded-full border border-marble/60 bg-forest/75 px-6 text-xs font-semibold tracking-[0.25em] uppercase backdrop-blur-sm transition-colors hover:border-gold hover:bg-gold hover:text-forest"
              >
                Lihat menu
              </Link>
            </motion.div>
          </motion.div>
        </AnimatePresence>
      </div>

      {/* panah */}
      <button
        onClick={() => go(-1)}
        aria-label="Kategori sebelumnya"
        className="absolute bottom-5 left-4 z-10 flex size-12 md:top-1/2 md:bottom-auto md:left-8 md:-translate-y-1/2 items-center justify-center rounded-full border border-marble/30 bg-forest/30 backdrop-blur-sm transition-colors hover:border-gold hover:text-gold"
      >
        <ArrowLeftIcon className="size-5" />
      </button>
      <button
        onClick={() => go(1)}
        aria-label="Kategori berikutnya"
        className="absolute right-4 bottom-5 z-10 flex size-12 md:top-1/2 md:right-8 md:bottom-auto md:-translate-y-1/2 items-center justify-center rounded-full border border-marble/30 bg-forest/30 backdrop-blur-sm transition-colors hover:border-gold hover:text-gold"
      >
        <ArrowRightIcon className="size-5" />
      </button>

      {/* penghitung + titik */}
      <div className="absolute bottom-10 left-1/2 z-10 flex -translate-x-1/2 items-center gap-2 md:bottom-8 md:left-8 md:translate-x-0">
        {slides.map((s, i) => (
          <button
            key={s.id}
            onClick={() => goTo(i)}
            aria-label={s.label}
            aria-current={i === index}
            className={cn('h-1.5 rounded-full transition-all duration-500', i === index ? 'w-8 bg-gold' : 'w-1.5 bg-marble/40 hover:bg-marble/70')}
          />
        ))}
        <span className="ml-3 hidden font-mono text-xs text-marble/60 md:inline">
          {String(index + 1).padStart(2, '0')} / {String(slides.length).padStart(2, '0')}
        </span>
      </div>

      {/* thumbnail kategori berikutnya */}
      <div className="absolute right-8 bottom-6 z-10 hidden gap-2 md:flex">
        {thumbs.map((t) => (
          <motion.button
            layout
            key={t.id}
            onClick={() => goTo(slides.indexOf(t))}
            aria-label={`Ke ${t.label}`}
            className="group flex size-20 items-center justify-center rounded-xl border border-marble/15 bg-forest/50 backdrop-blur-md transition-colors hover:border-gold/60"
          >
            <img src={t.hero} alt="" className="size-16 object-contain transition-transform duration-500 group-hover:scale-110 group-hover:rotate-12" />
          </motion.button>
        ))}
      </div>
    </section>
  )
}
