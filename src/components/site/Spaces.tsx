import { useCallback, useState } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'motion/react'
import { ArrowUpRightIcon } from 'lucide-react'
import { gallery, igLink, site } from '@/data/site'
import { cn } from '@/lib/utils'
import { Lightbox } from './Lightbox'
import { Reveal } from './motion'
import { useT } from '@/lib/i18n'

const ease = [0.16, 1, 0.3, 1] as const

const span: Record<string, string> = {
  big: 'col-span-2 row-span-2',
  tall: 'row-span-2',
  wide: 'col-span-2',
}

/** Satu kotak galeri: terbuka dari bawah saat masuk layar, foto sedikit zoom-out. */
function Tile({ i, onOpen }: { i: number; onOpen: (i: number) => void }) {
  const g = gallery[i]
  const t = useT()
  const reduce = useReducedMotion()
  return (
    <motion.button
      onClick={() => onOpen(i)}
      aria-label={`${t('Buka foto', 'Open photo')}: ${t(g.label)}`}
      className={cn('group relative overflow-hidden rounded-[1.25rem] bg-forest text-left', span[g.size ?? ''])}
    >
      <motion.img
        layoutId={`gal-${i}`}
        src={g.src}
        alt={t(g.label)}
        loading="lazy"
        initial={reduce ? false : { scale: 1.25 }}
        whileInView={{ scale: 1 }}
        viewport={{ once: true, margin: '-60px' }}
        transition={{ duration: 1.6, ease, delay: (i % 4) * 0.08 }}
        className="size-full object-cover transition-[filter] duration-500 group-hover:brightness-110"
      />
      {/* tirai hijau yang naik saat kotak masuk layar (foto tetap bisa diklik) */}
      {!reduce && (
        <motion.span
          aria-hidden
          initial={{ scaleY: 1 }}
          whileInView={{ scaleY: 0 }}
          viewport={{ once: true, margin: '-40px' }}
          transition={{ duration: 1.1, ease, delay: (i % 4) * 0.08 }}
          className="pointer-events-none absolute inset-0 z-10 origin-top bg-emerald-2"
        />
      )}
      <span className="pointer-events-none absolute inset-0 ring-1 ring-gold/0 transition ring-inset group-hover:ring-gold/50 group-focus-visible:ring-gold/70 rounded-[1.25rem]" />
    </motion.button>
  )
}

export function Spaces() {
  const t = useT()
  const [open, setOpen] = useState<number | null>(null)
  const [origin, setOrigin] = useState(0)
  const openAt = useCallback((i: number) => {
    setOrigin(i)
    setOpen(i)
  }, [])
  const step = useCallback((d: number) => setOpen((i) => (i === null ? i : (i + d + gallery.length) % gallery.length)), [])
  const close = useCallback(() => setOpen(null), [])

  return (
    <section id="suasana" className="emerald-noise relative overflow-hidden py-24 text-marble sm:py-32">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <Reveal className="flex flex-wrap items-end justify-between gap-4">
          <h2 className="text-4xl font-medium sm:text-6xl">
            <em className="text-gold-shine">{t('Suasana', 'Ambience')}</em>
          </h2>
          <a
            href={igLink}
            target="_blank"
            rel="noreferrer"
            className="group inline-flex items-center gap-1.5 rounded-full border border-gold/30 px-4 py-2 text-sm text-gold-soft transition-colors hover:border-gold hover:bg-gold/10"
          >
            @{site.instagram}
            <ArrowUpRightIcon className="size-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </a>
        </Reveal>

        <div className="mt-12 grid auto-rows-[8.5rem] grid-flow-dense grid-cols-2 gap-3 sm:auto-rows-[12rem] md:grid-cols-4 md:gap-4 lg:auto-rows-[14rem]">
          {gallery.map((_, i) => (
            <Tile key={i} i={i} onOpen={openAt} />
          ))}
        </div>
      </div>

      <AnimatePresence>{open !== null && <Lightbox items={gallery} layoutPrefix="gal" index={open} origin={origin} onClose={close} onStep={step} />}</AnimatePresence>
    </section>
  )
}
