import { useCallback, useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion, useInView, useReducedMotion } from 'motion/react'
import { ArrowLeftIcon, ArrowRightIcon, FlameIcon } from 'lucide-react'
import { chefPicks, formatK, formatRp } from '@/data/menu'
import { Link } from '@/lib/router'
import { cn } from '@/lib/utils'
import { Eyebrow } from './brand'
import { useT } from '@/lib/i18n'
import { responsive } from '@/lib/img'

const ease = [0.16, 1, 0.3, 1] as const
const AUTOPLAY = 5000

/**
 * Signature: satu hidangan disorot besar, sisanya jadi deretan thumbnail.
 * Berganti otomatis (berhenti saat disentuh / tidak terlihat), bisa dipilih manual.
 */
export function Signature() {
  const t = useT()
  const picks = chefPicks
  const reduce = useReducedMotion()
  const ref = useRef<HTMLElement>(null)
  const railRef = useRef<HTMLDivElement>(null)
  const inView = useInView(ref, { amount: 0.4 })
  const [[index, dir], setState] = useState<[number, number]>([0, 1])
  const [paused, setPaused] = useState(false)
  const [tick, setTick] = useState(0) // reset progress bar saat pilih manual

  const go = useCallback(
    (d: number) => setState(([i]) => [(i + d + picks.length) % picks.length, d]),
    [picks.length],
  )
  const pick = (i: number) => {
    setState(([cur]) => [i, i >= cur ? 1 : -1])
    setTick((t) => t + 1)
  }

  const playing = inView && !paused && !reduce
  useEffect(() => {
    if (!playing) return
    const t = setTimeout(() => go(1), AUTOPLAY)
    return () => clearTimeout(t)
  }, [playing, index, tick, go])

  // jaga thumbnail aktif tetap terlihat di deretan (HP)
  useEffect(() => {
    const rail = railRef.current
    const el = rail?.children[index] as HTMLElement | undefined
    if (rail && el && rail.scrollWidth > rail.clientWidth) {
      rail.scrollTo({ left: el.offsetLeft - rail.clientWidth / 2 + el.clientWidth / 2, behavior: 'smooth' })
    }
  }, [index])

  const item = picks[index]

  return (
    <section
      id="signature"
      ref={ref}
      onPointerEnter={(e) => e.pointerType === 'mouse' && setPaused(true)}
      onPointerLeave={() => setPaused(false)}
      onFocusCapture={() => setPaused(true)}
      onBlurCapture={() => setPaused(false)}
      className="marble relative overflow-hidden py-20 sm:py-28"
      aria-roledescription="carousel"
      aria-label={t('Signature, pilihan chef', 'Signature, chef’s picks')}
    >
      <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-10 px-4 sm:px-6 lg:grid-cols-[1.1fr_1fr] lg:gap-16">
        {/* panggung piring */}
        <div className="relative mx-auto aspect-square w-full max-w-[min(34rem,70vh)] lg:order-none">
          {/* nomor besar bergaris emas di belakang piring */}
          <AnimatePresence mode="popLayout" initial={false}>
            <motion.span
              key={'n' + index}
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -40 }}
              transition={{ duration: 0.7, ease }}
              aria-hidden
              className="absolute -top-6 -left-2 font-heading text-[clamp(6rem,16vw,11rem)] leading-none font-semibold text-transparent italic [-webkit-text-stroke:1.5px_rgb(154_109_34/0.45)] sm:-left-6"
            >
              {String(index + 1).padStart(2, '0')}
            </motion.span>
          </AnimatePresence>

          <div className="absolute inset-[6%] rounded-full border border-gold/40" />
          <div className="absolute inset-[12%] rounded-full bg-[radial-gradient(circle,rgb(255_255_255/0.95),rgb(239_231_216/0.55)_62%,transparent_72%)]" />
          {/* garis progres autoplay melingkar */}
          <svg viewBox="0 0 100 100" className="absolute top-[6%] left-[6%] size-[88%] -rotate-90 overflow-visible" aria-hidden>
            <motion.circle
              key={`${index}-${tick}-${playing}`}
              cx="50"
              cy="50"
              r="49.6"
              fill="none"
              stroke="var(--gold-deep)"
              strokeWidth="0.5"
              initial={{ pathLength: 0 }}
              animate={{ pathLength: playing ? 1 : 0 }}
              transition={{ duration: playing ? AUTOPLAY / 1000 : 0.3, ease: 'linear' }}
            />
          </svg>

          <AnimatePresence initial={false} custom={dir} mode="popLayout">
            <motion.img
              key={item.name}
              {...responsive(item.img!, '(min-width: 1024px) 30rem, 80vw')}
              alt={item.name}
              custom={dir}
              variants={{
                enter: (d: number) => ({ opacity: 0, rotate: d > 0 ? 90 : -90, scale: 0.7, x: d > 0 ? '30%' : '-30%' }),
                center: { opacity: 1, rotate: 0, scale: 1, x: 0 },
                exit: (d: number) => ({ opacity: 0, rotate: d > 0 ? -90 : 90, scale: 0.7, x: d > 0 ? '-30%' : '30%' }),
              }}
              initial="enter"
              animate="center"
              exit="exit"
              transition={{ duration: reduce ? 0 : 0.9, ease }}
              className="plate-shadow-soft absolute inset-[9%] size-[82%] object-contain"
            />
          </AnimatePresence>
        </div>

        {/* info + pilihan */}
        <div className="min-w-0 text-center lg:text-left">
          <Eyebrow className="text-gold-deep">{t('Signature · pilihan chef', 'Signature · chef’s picks')}</Eyebrow>

          <div className="mt-5 min-h-[9.5rem] sm:min-h-[11rem]" aria-live="polite">
            <AnimatePresence mode="wait" initial={false}>
              <motion.div
                key={item.name}
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -12 }}
                transition={{ duration: 0.45, ease }}
              >
                <h2 className="text-[clamp(2.4rem,5vw,4.2rem)] leading-[1.02] font-medium text-balance text-emerald">{item.name}</h2>
                <div className="mt-4 flex items-center justify-center gap-3 lg:justify-start">
                  <span className="font-heading text-3xl text-gold-deep" aria-label={formatRp(item.price)}>
                    {formatK(item.price)}
                  </span>
                  {item.spicy && (
                    <span className="inline-flex items-center gap-1 rounded-full bg-[#b4321e]/10 px-2.5 py-1 text-xs font-medium text-[#9c2a17]">
                      <FlameIcon className="size-3.5" /> {t('Bisa pedas', 'Can be spicy')}
                    </span>
                  )}
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

          {/* deretan thumbnail */}
          <div
            ref={railRef}
            role="tablist"
            aria-label={t('Pilih hidangan', 'Choose a dish')}
            className="no-scrollbar -mx-4 mt-8 flex snap-x gap-2 overflow-x-auto px-4 py-2 sm:mx-0 sm:px-0 lg:grid lg:grid-cols-6 lg:overflow-visible"
          >
            {picks.map((p, i) => (
              <button
                key={p.name}
                role="tab"
                aria-selected={i === index}
                aria-label={p.name}
                onClick={() => pick(i)}
                className={cn(
                  'group relative flex size-16 shrink-0 snap-center items-center justify-center rounded-full transition-all duration-300 sm:size-[4.5rem] lg:size-auto lg:aspect-square',
                  i === index ? 'bg-white shadow-[0_8px_24px_-8px_rgb(7_42_33/0.35)]' : 'opacity-60 hover:opacity-100',
                )}
              >
                {i === index && (
                  <motion.span layoutId="sig-ring" className="absolute inset-0 rounded-full ring-2 ring-gold-deep" transition={{ type: 'spring', stiffness: 400, damping: 32 }} />
                )}
                <img {...responsive(p.img!, '72px')} alt="" loading="lazy" className="size-[84%] object-contain transition-transform duration-500 group-hover:rotate-12" />
              </button>
            ))}
          </div>

          <div className="mt-8 flex items-center justify-center gap-3 lg:justify-start">
            <button
              onClick={() => {
                go(-1)
                setTick((t) => t + 1)
              }}
              aria-label={t('Hidangan sebelumnya', 'Previous dish')}
              className="flex size-11 items-center justify-center rounded-full border border-ink/15 text-emerald transition-colors hover:border-emerald hover:bg-emerald hover:text-gold-soft"
            >
              <ArrowLeftIcon className="size-4" />
            </button>
            <button
              onClick={() => {
                go(1)
                setTick((t) => t + 1)
              }}
              aria-label={t('Hidangan berikutnya', 'Next dish')}
              className="flex size-11 items-center justify-center rounded-full border border-ink/15 text-emerald transition-colors hover:border-emerald hover:bg-emerald hover:text-gold-soft"
            >
              <ArrowRightIcon className="size-4" />
            </button>
            <span className="ml-2 font-mono text-xs text-ink/45">
              {String(index + 1).padStart(2, '0')} / {String(picks.length).padStart(2, '0')}
            </span>
            <Link
              href="/menu"
              className="group ml-auto hidden items-center gap-1.5 text-sm font-medium text-gold-deep lg:inline-flex"
            >
              {t('Semua menu', 'Full menu')} <ArrowRightIcon className="size-4 transition-transform group-hover:translate-x-1" />
            </Link>
          </div>
        </div>
      </div>
    </section>
  )
}
