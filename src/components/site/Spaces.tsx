import { useCallback, useEffect, useState } from 'react'
import { AnimatePresence, motion, useReducedMotion, type PanInfo } from 'motion/react'
import { ArrowLeftIcon, ArrowRightIcon, ArrowUpRightIcon, XIcon } from 'lucide-react'
import { gallery, igLink, site } from '@/data/site'
import { cn } from '@/lib/utils'
import { Reveal } from './motion'

const ease = [0.16, 1, 0.3, 1] as const

const span: Record<string, string> = {
  big: 'col-span-2 row-span-2',
  tall: 'row-span-2',
  wide: 'col-span-2',
}

/** Satu kotak galeri: terbuka dari bawah saat masuk layar, foto sedikit zoom-out. */
function Tile({ i, onOpen }: { i: number; onOpen: (i: number) => void }) {
  const g = gallery[i]
  const reduce = useReducedMotion()
  return (
    <motion.button
      onClick={() => onOpen(i)}
      aria-label={`Buka foto: ${g.label}`}
      className={cn('group relative overflow-hidden rounded-[1.25rem] bg-forest text-left', span[g.size ?? ''])}
    >
      <motion.img
        layoutId={`gal-${i}`}
        src={g.src}
        alt={g.label}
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
      <span className="pointer-events-none absolute inset-0 bg-gradient-to-t from-forest/85 via-forest/0 to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100 group-focus-visible:opacity-100" />
      <span className="pointer-events-none absolute bottom-4 left-4 translate-y-2 font-heading text-lg text-marble opacity-0 transition-all duration-500 group-hover:translate-y-0 group-hover:opacity-100 group-focus-visible:translate-y-0 group-focus-visible:opacity-100 sm:text-xl">
        {g.label}
      </span>
    </motion.button>
  )
}

function Lightbox({ index, origin, onClose, onStep }: { index: number; origin: number; onClose: () => void; onStep: (d: number) => void }) {
  const g = gallery[index]
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose()
      if (e.key === 'ArrowRight') onStep(1)
      if (e.key === 'ArrowLeft') onStep(-1)
    }
    window.addEventListener('keydown', onKey)
    const prev = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    return () => {
      window.removeEventListener('keydown', onKey)
      document.body.style.overflow = prev
    }
  }, [onClose, onStep])

  const onDragEnd = (_: unknown, info: PanInfo) => {
    if (info.offset.y > 120) onClose()
    else if (info.offset.x < -60) onStep(1)
    else if (info.offset.x > 60) onStep(-1)
  }

  return (
    <motion.div
      role="dialog"
      aria-modal="true"
      aria-label={g.label}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-50 flex items-center justify-center bg-forest/95 p-4 backdrop-blur-md sm:p-10"
      onClick={onClose}
    >
      <motion.figure
        drag
        dragConstraints={{ left: 0, right: 0, top: 0, bottom: 0 }}
        dragElastic={0.25}
        onDragEnd={onDragEnd}
        onClick={(e) => e.stopPropagation()}
        className="flex max-h-full flex-col items-center"
      >
        <motion.img
          // hanya foto yang pertama dibuka yang "terbang" dari galeri; sisanya crossfade
          layoutId={index === origin ? `gal-${index}` : undefined}
          key={index}
          src={g.src}
          alt={g.label}
          draggable={false}
          initial={index === origin ? undefined : { opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5, ease }}
          className="max-h-[78svh] min-h-[55svh] w-auto max-w-full rounded-2xl object-contain shadow-2xl"
        />
        <figcaption className="mt-4 flex items-center gap-3 text-marble">
          <span className="font-heading text-xl">{g.label}</span>
          <span className="font-mono text-xs text-marble/50">
            {index + 1} / {gallery.length}
          </span>
        </figcaption>
      </motion.figure>

      <button onClick={onClose} aria-label="Tutup" className="absolute top-4 right-4 flex size-11 items-center justify-center rounded-full border border-marble/25 text-marble hover:border-gold hover:text-gold">
        <XIcon className="size-5" />
      </button>
      <button
        onClick={(e) => {
          e.stopPropagation()
          onStep(-1)
        }}
        aria-label="Foto sebelumnya"
        className="absolute bottom-6 left-1/2 flex size-11 -translate-x-[120%] items-center justify-center rounded-full border border-marble/25 text-marble hover:border-gold hover:text-gold sm:top-1/2 sm:bottom-auto sm:left-6 sm:translate-x-0 sm:-translate-y-1/2"
      >
        <ArrowLeftIcon className="size-5" />
      </button>
      <button
        onClick={(e) => {
          e.stopPropagation()
          onStep(1)
        }}
        aria-label="Foto berikutnya"
        className="absolute right-1/2 bottom-6 flex size-11 translate-x-[120%] items-center justify-center rounded-full border border-marble/25 text-marble hover:border-gold hover:text-gold sm:top-1/2 sm:right-6 sm:bottom-auto sm:translate-x-0 sm:-translate-y-1/2"
      >
        <ArrowRightIcon className="size-5" />
      </button>
    </motion.div>
  )
}

export function Spaces() {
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
            <em className="text-gold-shine">Suasana</em>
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

        <div className="mt-12 grid auto-rows-[9.5rem] grid-flow-dense grid-cols-2 gap-3 sm:auto-rows-[12rem] md:grid-cols-4 md:gap-4 lg:auto-rows-[14rem]">
          {gallery.map((_, i) => (
            <Tile key={i} i={i} onOpen={openAt} />
          ))}
        </div>
      </div>

      <AnimatePresence>{open !== null && <Lightbox index={open} origin={origin} onClose={close} onStep={step} />}</AnimatePresence>
    </section>
  )
}
