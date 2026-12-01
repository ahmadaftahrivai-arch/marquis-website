import { useEffect, useRef } from 'react'
import { motion } from 'motion/react'
import { animate } from 'animejs'
import { ArrowUpRightIcon } from 'lucide-react'
import { igLink, igPosts, site, spaces } from '@/data/site'
import { Reveal, staggerChild, staggerParent } from './motion'

function IgStrip() {
  const ref = useRef<HTMLDivElement>(null)
  useEffect(() => {
    const el = ref.current
    if (!el || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const a = animate(el, { x: ['0%', '-50%'], duration: 60000, ease: 'linear', loop: true })
    const pause = () => a.pause()
    const play = () => a.play()
    el.addEventListener('pointerenter', pause)
    el.addEventListener('pointerleave', play)
    return () => {
      el.removeEventListener('pointerenter', pause)
      el.removeEventListener('pointerleave', play)
      a.revert()
    }
  }, [])
  const posts = [...igPosts, ...igPosts]
  return (
    <div className="mt-8 overflow-hidden [mask-image:linear-gradient(90deg,transparent,black_6%,black_94%,transparent)]">
      <div ref={ref} className="flex w-max gap-3">
        {posts.map((p, i) => (
          <a
            key={i}
            href={igLink}
            target="_blank"
            rel="noreferrer"
            aria-hidden={i >= igPosts.length}
            tabIndex={i >= igPosts.length ? -1 : undefined}
            className="group relative w-44 shrink-0 overflow-hidden rounded-xl"
          >
            <img src={p.img} alt={p.alt} loading="lazy" className="aspect-[3/4] w-full object-cover transition-transform duration-700 group-hover:scale-105" />
            <span className="absolute inset-0 ring-1 ring-gold/0 transition ring-inset group-hover:ring-gold/60" />
          </a>
        ))}
      </div>
    </div>
  )
}

export function Spaces() {
  return (
    <section id="suasana" className="emerald-noise relative overflow-hidden py-24 text-marble sm:py-32">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <Reveal>
          <h2 className="text-4xl font-medium sm:text-6xl">
            <em className="text-gold-shine">Suasana</em>
          </h2>
        </Reveal>

        <motion.ul
          variants={staggerParent}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: '-80px' }}
          className="mt-16 grid gap-x-10 gap-y-4 md:grid-cols-2"
        >
          {spaces.map((s) => (
            <motion.li key={s.title} variants={staggerChild}>
              <div className="group flex items-center gap-5 rounded-[1.75rem] border border-gold/15 bg-forest/40 p-3 pr-6 transition-colors duration-500 hover:border-gold/40 hover:bg-forest/70">
                <div className="relative w-28 shrink-0 overflow-hidden rounded-[1.25rem] sm:w-36">
                  <img
                    src={s.img}
                    alt={s.title}
                    loading="lazy"
                    className="aspect-[3/4] w-full object-cover transition-transform duration-700 group-hover:scale-110"
                  />
                </div>
                <div>
                  <h3 className="text-2xl text-gold-soft sm:text-[1.75rem]">{s.title}</h3>
                </div>
              </div>
            </motion.li>
          ))}
        </motion.ul>
      </div>

      {/* feed instagram asli, berjalan pelan (anime.js) */}
      <div className="mt-24">
        <Reveal className="mx-auto flex max-w-7xl flex-wrap items-end justify-between gap-4 px-4 sm:px-6">
          <div>
            <p className="font-heading text-3xl">@{site.instagram}</p>
          </div>
          <a
            href={igLink}
            target="_blank"
            rel="noreferrer"
            className="group inline-flex items-center gap-1.5 rounded-full border border-gold/30 px-4 py-2 text-sm text-gold-soft transition-colors hover:border-gold hover:bg-gold/10"
          >
            Ikuti kami <ArrowUpRightIcon className="size-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </a>
        </Reveal>
        <IgStrip />
      </div>
    </section>
  )
}
