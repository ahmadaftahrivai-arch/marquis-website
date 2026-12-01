import { useEffect, useRef, useState } from 'react'
import { motion, useReducedMotion, useScroll, useTransform, type MotionValue } from 'motion/react'
import { chefPicks, formatK, formatRp, type Item } from '@/data/menu'
import { Eyebrow } from './brand'

function PickCard({ item, index, progress, total }: { item: Item; index: number; progress?: MotionValue<number>; total: number }) {
  const reduce = useReducedMotion()
  const fallback = useTransform(() => 0)
  const rotate = useTransform(progress ?? fallback, [0, 1], reduce ? [0, 0] : [-25 + index * 6, 60 + index * 6])
  return (
    <article className="group relative flex w-[78vw] shrink-0 snap-center flex-col sm:w-[22rem] lg:w-[clamp(15rem,36vh,24rem)]">
      <div className="relative aspect-square">
        <div className="absolute inset-[6%] rounded-full border border-gold/40 transition-transform duration-700 group-hover:scale-105" />
        <div className="absolute inset-[11%] rounded-full bg-[radial-gradient(circle,rgb(255_255_255/0.9),rgb(239_231_216/0.4)_65%,transparent_70%)]" />
        <motion.img
          src={item.img}
          alt={item.name}
          loading="lazy"
          style={{ rotate }}
          className="plate-shadow-soft absolute inset-[8%] size-[84%] object-contain transition-transform duration-700 group-hover:scale-[1.04]"
        />
        <span className="absolute top-[6%] left-[2%] rounded-full bg-emerald px-3 py-1 font-mono text-[11px] text-gold-soft">
          {String(index + 1).padStart(2, '0')} / {String(total).padStart(2, '0')}
        </span>
      </div>
      <div className="mt-4 px-2 text-center">
        <h3 className="mt-2 text-[1.7rem] leading-tight text-emerald">{item.name}</h3>
        <p className="mt-4 inline-flex items-baseline gap-2">
          <span className="font-heading text-2xl text-emerald" aria-label={formatRp(item.price)}>
            {formatK(item.price)}
          </span>
        </p>
      </div>
    </article>
  )
}

export function Signature() {
  const picks = chefPicks
  const outer = useRef<HTMLElement>(null)
  const track = useRef<HTMLDivElement>(null)
  const [dist, setDist] = useState(0)
  const [desktop, setDesktop] = useState(false)

  useEffect(() => {
    const mq = window.matchMedia('(min-width: 1024px)')
    const measure = () => {
      setDesktop(mq.matches)
      if (track.current) setDist(Math.max(0, track.current.scrollWidth - window.innerWidth + 48))
    }
    measure()
    mq.addEventListener('change', measure)
    window.addEventListener('resize', measure)
    return () => {
      mq.removeEventListener('change', measure)
      window.removeEventListener('resize', measure)
    }
  }, [])

  // ukur ulang setelah tampilan desktop (track) benar-benar dirender
  useEffect(() => {
    if (desktop && track.current) setDist(Math.max(0, track.current.scrollWidth - window.innerWidth + 48))
  }, [desktop])

  const { scrollYProgress } = useScroll({ target: outer, offset: ['start start', 'end end'] })
  const x = useTransform(scrollYProgress, [0, 1], [0, -dist])
  const bar = useTransform(scrollYProgress, [0, 1], ['0%', '100%'])

  const header = (
    <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-6 px-4 sm:px-6 md:flex-row md:items-end">
      <div>
        <Eyebrow className="text-gold-deep">Pilihan chef</Eyebrow>
        <h2 className="mt-3 text-4xl font-medium text-emerald sm:text-6xl">
          <em className="text-gold-deep">Signature</em>
        </h2>
      </div>
    </div>
  )

  if (!desktop) {
    return (
      <section id="signature" className="marble py-20">
        {header}
        <div className="no-scrollbar mt-10 flex snap-x snap-mandatory gap-6 overflow-x-auto px-[11vw] pb-4">
          {picks.map((p, i) => (
            <PickCard key={p.name} item={p} index={i} total={picks.length} />
          ))}
        </div>
      </section>
    )
  }

  return (
    <section id="signature" ref={outer} className="marble relative" style={{ height: `calc(100vh + ${dist}px)` }}>
      <div className="sticky top-0 flex h-screen flex-col justify-center overflow-hidden pt-[4.5rem]">
        {header}
        <motion.div ref={track} style={{ x }} className="mt-[4vh] flex w-max gap-10 pr-12 pl-[max(1.5rem,calc((100vw-80rem)/2+1.5rem))]">
          {picks.map((p, i) => (
            <PickCard key={p.name} item={p} index={i} total={picks.length} progress={scrollYProgress} />
          ))}
        </motion.div>
        <div className="mx-auto mt-[3vh] h-px w-full max-w-7xl px-6">
          <div className="h-px w-full bg-ink/10">
            <motion.div style={{ width: bar }} className="h-px bg-gold-deep" />
          </div>
        </div>
      </div>
    </section>
  )
}
