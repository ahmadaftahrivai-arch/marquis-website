import { useCallback, useEffect, useState } from 'react'
import { AnimatePresence, motion, useReducedMotion, type PanInfo } from 'motion/react'
import { ArrowLeftIcon, ArrowRightIcon } from 'lucide-react'
import { Bird } from '@/components/site/brand'
import { Curtain, CURTAIN_DELAY, useFirstVisit } from '@/components/site/Curtain'
import { categories } from '@/data/menu'
import { Link, useTitle } from '@/lib/router'
import { cn } from '@/lib/utils'
import { useT } from '@/lib/i18n'
import { responsive } from '@/lib/img'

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
  const t = useT()
  useTitle('Menu · Marquis Coffee & Eatery')
  const reduce = useReducedMotion()
  const first = useFirstVisit()
  // jeda sebelum isi masuk: lebih lama saat tirai diputar
  const D = reduce ? 0 : first ? CURTAIN_DELAY : 0.1
  // setelah pembuka selesai, elemen yang baru muncul (mis. thumbnail) tidak ikut menunggu
  const [introDone, setIntroDone] = useState(false)
  useEffect(() => {
    const t = setTimeout(() => setIntroDone(true), (D + 1.4) * 1000)
    return () => clearTimeout(t)
  }, [D])
  const enter = (delay: number, from: Record<string, number | string>) =>
    reduce || introDone ? {} : { initial: { opacity: 0, ...from }, animate: { opacity: 1, x: 0, y: 0, scale: 1, rotate: 0 }, transition: { duration: 0.9, ease, delay: D + delay } }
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
    <section className="relative isolate h-svh min-h-[560px] overflow-hidden bg-forest text-marble" aria-roledescription="carousel" aria-label={t('Kategori menu', 'Menu categories')}>
      {/* tirai pembuka: burung emas lalu layar terangkat */}
      <Curtain show={first}>
        <Bird className="h-14 w-auto text-gold" />
        <span className="mt-4 font-heading text-sm tracking-[0.5em] text-gold-soft">MENU</span>
      </Curtain>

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
          <img {...responsive(slide.hero, '200px')} alt="" className="size-full scale-125 object-cover opacity-45 blur-3xl saturate-150" />
        </motion.div>
      </AnimatePresence>
      <div className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_center,transparent_0%,rgb(7_42_33/0.55)_55%,rgb(7_42_33/0.95)_100%)]" />

      {/* piring + nama kategori */}
      <motion.div
        drag={reduce ? false : 'x'}
        dragConstraints={{ left: 0, right: 0 }}
        dragElastic={0.18}
        onDragEnd={onDragEnd}
        data-cursor={reduce ? undefined : t('Geser', 'Drag')}
        className="absolute inset-0 flex cursor-grab items-center justify-center active:cursor-grabbing"
      >
        <motion.div className="flex items-center justify-center" {...enter(0, { scale: 0.45, rotate: -140 })}>
        <AnimatePresence initial={false} custom={dir} mode="popLayout">
          <motion.img
            key={slide.id}
            {...responsive(slide.hero, '(min-width: 768px) min(40rem, 60svh), min(72vw, 44svh)')}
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
            className="plate-shadow pointer-events-none size-[min(72vw,44svh)] object-contain md:size-[min(40rem,60svh)] select-none"
          />
        </AnimatePresence>
        </motion.div>
      </motion.div>

      <motion.div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center px-4 text-center" {...enter(0.2, { y: 70 })}>
        <AnimatePresence mode="wait" initial={false}>
          <motion.div key={slide.id} className="flex flex-col items-center">
            <h1 className="overflow-hidden pb-[0.12em] font-heading text-[clamp(2.8rem,8vw+1rem,6.5rem)] leading-[0.95] font-medium tracking-tight [text-shadow:0_6px_40px_rgb(0_0_0/0.45)]">
              <motion.span
                className="block"
                initial={reduce ? false : { y: '105%' }}
                animate={{ y: 0 }}
                exit={{ y: '-105%' }}
                transition={{ duration: 0.7, ease }}
              >
                {t(slide.label)}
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
                {t('Lihat menu', 'View menu')}
              </Link>
            </motion.div>
          </motion.div>
        </AnimatePresence>
      </motion.div>

      {/* panah */}
      <motion.div className="absolute bottom-5 left-4 z-10 md:top-[calc(50%-1.5rem)] md:bottom-auto md:left-8" {...enter(0.45, { x: -40 })}>
      <button
        onClick={() => go(-1)}
        aria-label={t('Kategori sebelumnya', 'Previous category')}
        className="flex size-12 items-center justify-center rounded-full border border-marble/30 bg-forest/30 backdrop-blur-sm transition-colors hover:border-gold hover:text-gold"
      >
        <ArrowLeftIcon className="size-5" />
      </button>
      </motion.div>
      <motion.div className="absolute right-4 bottom-5 z-10 md:top-[calc(50%-1.5rem)] md:right-8 md:bottom-auto" {...enter(0.45, { x: 40 })}>
      <button
        onClick={() => go(1)}
        aria-label={t('Kategori berikutnya', 'Next category')}
        className="flex size-12 items-center justify-center rounded-full border border-marble/30 bg-forest/30 backdrop-blur-sm transition-colors hover:border-gold hover:text-gold"
      >
        <ArrowRightIcon className="size-5" />
      </button>
      </motion.div>

      {/* penghitung + titik */}
      <div className="absolute bottom-10 left-1/2 z-10 -translate-x-1/2 md:bottom-8 md:left-8 md:translate-x-0">
      <motion.div className="flex items-center gap-2" {...enter(0.55, { y: 20 })}>
        {slides.map((s, i) => (
          <button
            key={s.id}
            onClick={() => goTo(i)}
            aria-label={t(s.label)}
            aria-current={i === index}
            className={cn('h-1.5 rounded-full transition-all duration-500', i === index ? 'w-8 bg-gold' : 'w-1.5 bg-marble/40 hover:bg-marble/70')}
          />
        ))}
        <span className="ml-3 hidden font-mono text-xs text-marble/60 md:inline">
          {String(index + 1).padStart(2, '0')} / {String(slides.length).padStart(2, '0')}
        </span>
      </motion.div>
      </div>

      {/* thumbnail kategori berikutnya */}
      <div className="absolute right-8 bottom-6 z-10 hidden gap-2 md:flex">
        {thumbs.map((th, k) => (
          <motion.button
            layout
            key={th.id}
            {...enter(0.6 + k * 0.07, { y: 30 })}
            onClick={() => goTo(slides.indexOf(th))}
            aria-label={`${t('Ke', 'Go to')} ${t(th.label)}`}
            className="group flex size-20 items-center justify-center rounded-xl border border-marble/15 bg-forest/50 backdrop-blur-md transition-colors hover:border-gold/60"
          >
            <img {...responsive(th.hero, '64px')} alt="" className="size-16 object-contain transition-transform duration-500 group-hover:scale-110 group-hover:rotate-12" />
          </motion.button>
        ))}
      </div>
    </section>
  )
}
