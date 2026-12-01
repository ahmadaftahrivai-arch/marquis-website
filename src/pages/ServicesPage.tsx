import { useCallback, useState } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import { services, type Service } from '@/data/site'
import { Arch } from '@/components/site/Services'
import { Lightbox } from '@/components/site/Lightbox'
import { PageHeader } from '@/components/site/PageHeader'
import { Reveal } from '@/components/site/motion'
import { useT } from '@/lib/i18n'
import { useTitle } from '@/lib/router'
import { cn } from '@/lib/utils'
import { responsive } from '@/lib/img'

/** Halaman /layanan: tiap layanan dalam satu baris (foto lengkung + info + poster). */
export function ServicesPage() {
  const t = useT()
  useTitle(`${t('Layanan', 'Services')} · Marquis Coffee & Eatery`)
  const [open, setOpen] = useState<{ s: Service; i: number } | null>(null)
  const step = useCallback(
    (d: number) => setOpen((o) => (o && o.s.photos ? { ...o, i: (o.i + d + o.s.photos.length) % o.s.photos.length } : o)),
    [],
  )
  const close = useCallback(() => setOpen(null), [])

  return (
    <>
      <PageHeader eyebrow={t('Our services', 'What we offer')} title={t('Layanan', 'Services')} image="/vip/vip-room.webp" />

      <section className="bg-paper py-20 sm:py-28">
        <div className="mx-auto max-w-6xl space-y-24 px-4 sm:space-y-32 sm:px-6">
          {services.map((s, k) => (
            <article
              key={s.title.id}
              id={s.title.id.toLowerCase().replace(/\s+/g, '-')}
              className="grid items-center gap-10 md:grid-cols-[0.9fr_1.1fr] md:gap-16"
            >
              <Reveal className={cn('group flex justify-center', k % 2 && 'md:order-2')}>
                <Arch s={s} onOpen={s.photos ? () => setOpen({ s, i: 0 }) : undefined} />
              </Reveal>

              <Reveal delay={0.1} className="text-center md:text-left">
                <span className="font-mono text-sm text-gold-deep">0{k + 1}</span>
                <h2 className="mt-2 text-4xl text-emerald sm:text-5xl">{t(s.title)}</h2>
                <p className="mx-auto mt-4 max-w-md text-lg leading-relaxed text-ink/65 md:mx-0">{t(s.desc)}</p>
                {s.info && <p className="mt-4 font-heading text-xl text-gold-deep italic">{t(s.info)}</p>}

                {s.photos && (
                  <ul className="mt-8 grid grid-cols-4 gap-2 sm:gap-3">
                    {s.photos.map((p, i) => (
                      <li key={p.src}>
                        <motion.button
                          whileHover={{ y: -4 }}
                          onClick={() => setOpen({ s, i })}
                          data-cursor={t('Lihat', 'View')}
                          aria-label={t(p.label)}
                          className="block w-full overflow-hidden rounded-xl ring-1 ring-ink/10 transition-shadow hover:shadow-lg hover:ring-gold/60"
                        >
                          <img {...responsive(p.src, '(min-width: 768px) 12vw, 25vw')} alt="" loading="lazy" className="aspect-[4/5] w-full object-cover" />
                        </motion.button>
                      </li>
                    ))}
                  </ul>
                )}
              </Reveal>
            </article>
          ))}
        </div>
      </section>

      <AnimatePresence>
        {open?.s.photos && (
          <Lightbox items={open.s.photos} layoutPrefix={`svc-${open.s.title.id}`} index={open.i} origin={-1} onClose={close} onStep={step} />
        )}
      </AnimatePresence>
    </>
  )
}
