import { useEffect } from 'react'
import { motion, type PanInfo } from 'motion/react'
import { ArrowLeftIcon, ArrowRightIcon, XIcon } from 'lucide-react'
import { useT, type Tx } from '@/lib/i18n'

const ease = [0.16, 1, 0.3, 1] as const

export type LightboxItem = { src: string; label: Tx }

/** Lightbox generik: klik untuk tutup, panah/geser untuk pindah, Esc untuk keluar. */
export function Lightbox({
  items,
  index,
  origin,
  layoutPrefix,
  onClose,
  onStep,
}: {
  items: LightboxItem[]
  index: number
  origin: number
  layoutPrefix: string
  onClose: () => void
  onStep: (d: number) => void
}) {
  const g = items[index]
  const t = useT()
  const label = t(g.label)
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
      aria-label={label}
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
          layoutId={index === origin ? `${layoutPrefix}-${index}` : undefined}
          key={index}
          src={g.src}
          alt={label}
          draggable={false}
          initial={index === origin ? undefined : { opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5, ease }}
          className="max-h-[78svh] min-h-[55svh] w-auto max-w-full rounded-2xl object-contain shadow-2xl"
        />
        <figcaption className="mt-4 flex items-center gap-3 text-marble">
          <span className="font-mono text-xs text-marble/50">
            {index + 1} / {items.length}
          </span>
        </figcaption>
      </motion.figure>

      <button onClick={onClose} aria-label={t('Tutup', 'Close')} className="absolute top-4 right-4 flex size-11 items-center justify-center rounded-full border border-marble/25 text-marble hover:border-gold hover:text-gold">
        <XIcon className="size-5" />
      </button>
      <button
        onClick={(e) => {
          e.stopPropagation()
          onStep(-1)
        }}
        aria-label={t('Foto sebelumnya', 'Previous photo')}
        className="absolute bottom-6 left-1/2 flex size-11 -translate-x-[120%] items-center justify-center rounded-full border border-marble/25 text-marble hover:border-gold hover:text-gold sm:top-1/2 sm:bottom-auto sm:left-6 sm:translate-x-0 sm:-translate-y-1/2"
      >
        <ArrowLeftIcon className="size-5" />
      </button>
      <button
        onClick={(e) => {
          e.stopPropagation()
          onStep(1)
        }}
        aria-label={t('Foto berikutnya', 'Next photo')}
        className="absolute right-1/2 bottom-6 flex size-11 translate-x-[120%] items-center justify-center rounded-full border border-marble/25 text-marble hover:border-gold hover:text-gold sm:top-1/2 sm:right-6 sm:bottom-auto sm:translate-x-0 sm:-translate-y-1/2"
      >
        <ArrowRightIcon className="size-5" />
      </button>
    </motion.div>
  )
}
