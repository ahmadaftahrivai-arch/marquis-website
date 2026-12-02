import { useEffect, useRef } from 'react'
import { animate } from 'animejs'
import { ArrowUpRightIcon, StarIcon } from 'lucide-react'
import { googleRating, mapsUrl, reviews } from '@/data/site'
import { Eyebrow } from './brand'
import { Reveal } from './motion'
import { useT } from '@/lib/i18n'

type Review = (typeof reviews)[number]

function Stars({ className = 'size-4' }: { className?: string }) {
  const t = useT()
  return (
    <span role="img" className="flex gap-0.5 text-gold" aria-label={t('5 dari 5 bintang', '5 out of 5 stars')}>
      {Array.from({ length: 5 }).map((_, i) => (
        <StarIcon key={i} className={`${className} fill-current`} />
      ))}
    </span>
  )
}

function Card({ r, hidden }: { r: Review; hidden?: boolean }) {
  const t = useT()
  return (
    <figure
      aria-hidden={hidden}
      className="flex w-[19rem] shrink-0 flex-col rounded-[1.5rem] border border-gold/25 bg-white/70 p-6 backdrop-blur-sm sm:w-[22rem]"
    >
      <Stars />
      <blockquote className="mt-4 line-clamp-5 flex-1 text-[0.95rem] leading-relaxed text-ink/80">“{r.text}”</blockquote>
      <figcaption className="mt-5 flex items-center gap-3">
        <span className="flex size-9 items-center justify-center rounded-full bg-emerald font-heading text-sm text-gold-soft">{r.name[0]}</span>
        <span className="text-sm leading-tight">
          <span className="block font-semibold text-emerald">{r.name}</span>
          <span className="text-xs text-ink/50">
            {r.guide ? 'Local Guide · ' : ''}
            {t(r.when)}
          </span>
        </span>
      </figcaption>
    </figure>
  )
}

/** Satu baris kartu yang berjalan terus (anime.js), berhenti saat disentuh kursor. */
function Row({ items, reverse = false, speed = 70000 }: { items: Review[]; reverse?: boolean; speed?: number }) {
  const ref = useRef<HTMLDivElement>(null)
  // ulangi kartu sampai setengah lintasan cukup panjang untuk layar lebar (min. 8 kartu), lalu gandakan
  const base: Review[] = []
  while (base.length < 8) base.push(...items)
  const track = [...base, ...base]
  useEffect(() => {
    const el = ref.current
    if (!el || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const a = animate(el, { x: reverse ? ['-50%', '0%'] : ['0%', '-50%'], duration: speed, ease: 'linear', loop: true })
    const pause = () => a.pause()
    const play = () => a.play()
    el.addEventListener('pointerenter', pause)
    el.addEventListener('pointerleave', play)
    return () => {
      el.removeEventListener('pointerenter', pause)
      el.removeEventListener('pointerleave', play)
      a.revert()
    }
  }, [reverse, speed])
  return (
    <div className="overflow-hidden py-2 [mask-image:linear-gradient(90deg,transparent,black_8%,black_92%,transparent)] motion-reduce:overflow-x-auto">
      <div ref={ref} className="flex w-max gap-4 pr-4">
        {track.map((r, i) => (
          <Card key={i} r={r} hidden={i >= items.length} />
        ))}
      </div>
    </div>
  )
}

export function Reviews() {
  const t = useT()
  const half = Math.ceil(reviews.length / 2)
  return (
    <section id="ulasan" className="marble overflow-hidden py-24 sm:py-32">
      <div className="mx-auto flex max-w-6xl flex-col items-center px-4 text-center sm:px-6">
        <Reveal className="flex flex-col items-center">
          <Eyebrow className="text-gold-deep">{t('Kata mereka', 'Reviews')}</Eyebrow>
          <p className="mt-4 font-heading text-[clamp(4.5rem,12vw,7.5rem)] leading-none text-emerald">
            {googleRating.toLocaleString('id-ID', { minimumFractionDigits: 1 })}
          </p>
          <Stars className="mt-3 size-6" />
          <a
            href={mapsUrl}
            target="_blank"
            rel="noreferrer"
            className="group mt-5 inline-flex items-center gap-1.5 text-sm font-medium text-gold-deep"
          >
            {t('Ulasan di Google Maps', 'Reviews on Google Maps')}
            <ArrowUpRightIcon className="size-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </a>
        </Reveal>
      </div>

      <Reveal delay={0.1} className="mt-14 space-y-4">
        <Row items={reviews.slice(0, half)} />
        <Row items={reviews.slice(half)} reverse speed={80000} />
      </Reveal>
    </section>
  )
}
