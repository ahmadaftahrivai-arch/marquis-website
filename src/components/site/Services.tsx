import { useCallback, useState } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import { ArrowRightIcon, ImagesIcon } from 'lucide-react'
import { Link } from '@/lib/router'
import { services, type Service } from '@/data/site'
import { Eyebrow } from './brand'
import { Lightbox } from './Lightbox'
import { Reveal, staggerChild, staggerParent } from './motion'
import { useT } from '@/lib/i18n'
import { responsive } from '@/lib/img'

export function Arch({ s, onOpen }: { s: Service; onOpen?: () => void }) {
  const t = useT()
  const title = t(s.title)
  const inner = (
    <span className="relative block aspect-[3/4] overflow-hidden rounded-t-full rounded-b-[1.1rem] ring-1 ring-gold/40">
      {s.cutout ? (
        <span className="emerald-noise flex size-full items-center justify-center">
          <img {...responsive(s.img, '16rem')} alt={title} loading="lazy" className="plate-shadow w-[78%] object-contain transition-transform duration-700 ease-out-expo group-hover:scale-110 group-hover:-rotate-6" />
        </span>
      ) : (
        <motion.img
          layoutId={s.photos ? `svc-${s.title.id}-0` : undefined}
          {...responsive(s.img, '20rem')}
          alt={title}
          loading="lazy"
          className="size-full object-cover transition-transform duration-700 ease-out-expo group-hover:scale-110"
        />
      )}
      {s.photos && (
        <span className="absolute bottom-4 left-1/2 inline-flex -translate-x-1/2 items-center gap-1.5 rounded-full bg-forest/75 px-3 py-1.5 text-xs text-marble backdrop-blur-md transition-colors group-hover:bg-gold group-hover:text-forest">
          <ImagesIcon className="size-3.5" /> {s.photos.length} {t('foto', 'photos')}
        </span>
      )}
    </span>
  )
  const frame = 'relative block w-full max-w-[20rem] overflow-hidden rounded-t-full rounded-b-[1.5rem] bg-emerald p-2 shadow-[0_30px_60px_-30px_rgb(7_42_33/0.5)]'
  return onOpen ? (
    <button onClick={onOpen} data-cursor={t('Lihat', 'View')} aria-label={`${t('Lihat foto', 'View photos')} ${title}`} className={frame}>
      {inner}
    </button>
  ) : (
    <div className={frame}>{inner}</div>
  )
}

/** Layanan: kartu berbingkai lengkung seperti jendela khas interior Marquis. */
export function Services() {
  const t = useT()
  const [open, setOpen] = useState<{ s: Service; i: number } | null>(null)
  const step = useCallback(
    (d: number) => setOpen((o) => (o && o.s.photos ? { ...o, i: (o.i + d + o.s.photos.length) % o.s.photos.length } : o)),
    [],
  )
  const close = useCallback(() => setOpen(null), [])

  return (
    <section id="layanan" className="bg-paper py-24 sm:py-32">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <Reveal className="text-center">
          <Eyebrow className="text-gold-deep">{t('Our services', 'What we offer')}</Eyebrow>
          <h2 className="mt-3 text-4xl font-medium text-emerald sm:text-6xl">
            <em className="text-gold-deep">{t('Layanan', 'Services')}</em>
          </h2>
        </Reveal>

        <motion.ul
          variants={staggerParent}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: '-80px' }}
          className="mt-14 grid gap-10 sm:grid-cols-2 lg:grid-cols-3 lg:gap-8"
        >
          {services.map((s) => (
            <motion.li key={s.title.id} variants={staggerChild} className="group flex flex-col items-center text-center">
              <Arch s={s} onOpen={s.photos ? () => setOpen({ s, i: 0 }) : undefined} />
              <h3 className="mt-7 text-3xl text-emerald">{t(s.title)}</h3>
              <p className="mt-2 max-w-[18rem] text-sm leading-relaxed text-ink/60">{t(s.desc)}</p>
              {s.info && <p className="mt-3 font-heading text-base text-gold-deep italic">{t(s.info)}</p>}
            </motion.li>
          ))}
        </motion.ul>

        <Reveal className="mt-14 flex justify-center">
          <Link
            href="/layanan"
            className="group inline-flex items-center gap-1.5 rounded-full border border-emerald/25 px-5 py-2.5 text-sm font-medium text-emerald transition-colors hover:border-emerald hover:bg-emerald hover:text-gold-soft"
          >
            {t('Detail layanan', 'Service details')}
            <ArrowRightIcon className="size-4 transition-transform group-hover:translate-x-1" />
          </Link>
        </Reveal>
      </div>

      <AnimatePresence>
        {open?.s.photos && (
          <Lightbox
            items={open.s.photos}
            layoutPrefix={`svc-${open.s.title.id}`}
            index={open.i}
            origin={-1}
            onClose={close}
            onStep={step}
          />
        )}
      </AnimatePresence>
    </section>
  )
}
