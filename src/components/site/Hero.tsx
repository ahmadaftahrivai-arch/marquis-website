import { useEffect, useRef, useState } from 'react'
import {
  motion,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
  type MotionValue,
} from 'motion/react'
import { splitText, createTimeline, stagger, utils } from 'animejs'
import { ArrowRightIcon } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { openStatus, waLink } from '@/data/site'
import { Link } from '@/lib/router'
import { Bird, DrawnBird, Eyebrow, Logo } from './brand'
import { Curtain, CURTAIN_DELAY, useFirstVisit } from './Curtain'
import { useLang, useT } from '@/lib/i18n'
import { responsive } from '@/lib/img'

const ease = [0.16, 1, 0.3, 1] as const

function Plate({
  src,
  alt,
  className,
  mx,
  my,
  depth,
  delay,
  offset,
  spin = 0,
  sizes,
}: {
  src: string
  alt: string
  className: string
  mx: MotionValue<number>
  my: MotionValue<number>
  depth: number
  delay: number
  offset: number
  spin?: number
  /** lebar tampil piring, untuk memilih versi gambar */
  sizes: string
}) {
  const reduce = useReducedMotion()
  const x = useTransform(mx, (v) => v * depth)
  const y = useTransform(my, (v) => v * depth)
  return (
    <motion.div style={{ x, y }} className={`absolute ${className}`}>
      <motion.img
        {...responsive(src, sizes)}
        alt={alt}
        draggable={false}
        initial={reduce ? false : { opacity: 0, scale: 0.6, rotate: -40, y: 60 }}
        animate={{ opacity: 1, scale: 1, rotate: 0, y: 0 }}
        transition={{ duration: 1.4, ease, delay: delay + offset }}
        className="plate-shadow size-full object-contain select-none"
        style={spin && !reduce ? { animation: `spin ${spin}s linear infinite` } : undefined}
      />
    </motion.div>
  )
}

export function Hero() {
  const ref = useRef<HTMLElement>(null)
  const titleRef = useRef<HTMLHeadingElement>(null)
  const reduce = useReducedMotion()
  const first = useFirstVisit()
  const D = first ? CURTAIN_DELAY : 0
  const t = useT()
  const lang = useLang()
  const [now, setNow] = useState(() => Date.now())
  const status = openStatus(lang, new Date(now))

  useEffect(() => {
    const id = setInterval(() => setNow(Date.now()), 60_000)
    return () => clearInterval(id)
  }, [])

  // parallax mengikuti kursor
  const mx = useSpring(useMotionValue(0), { stiffness: 60, damping: 18 })
  const my = useSpring(useMotionValue(0), { stiffness: 60, damping: 18 })
  function onMove(e: React.PointerEvent) {
    if (reduce || e.pointerType !== 'mouse') return
    const r = e.currentTarget.getBoundingClientRect()
    mx.set(((e.clientX - r.left) / r.width - 0.5) * 2)
    my.set(((e.clientY - r.top) / r.height - 0.5) * 2)
  }

  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] })
  const stageY = useTransform(scrollYProgress, [0, 1], ['0%', reduce ? '0%' : '22%'])
  const textY = useTransform(scrollYProgress, [0, 1], ['0%', reduce ? '0%' : '-10%'])
  const fade = useTransform(scrollYProgress, [0, 0.8], [1, reduce ? 1 : 0.2])

  // judul: kata demi kata naik (anime.js)
  useEffect(() => {
    const el = titleRef.current
    if (!el || reduce) return
    const split = splitText(el, { chars: { wrap: 'clip' }, accessible: true })
    split.chars.forEach((w: HTMLElement) => {
      const p = w.parentElement
      if (p && p !== el) {
        p.style.paddingBottom = '0.12em'
        p.style.marginBottom = '-0.12em'
      }
    })
    utils.set(split.chars, { y: '105%' }) // sembunyikan dulu selama jeda/tirai
    const tl = createTimeline({ delay: 500 + D * 1000 })
    tl.add(split.chars, { y: ['105%', '0%'], duration: 1100, ease: 'out(4)', delay: stagger(55) })
    return () => {
      tl.revert()
      split.revert()
    }
  }, [reduce, D])

  return (
    <section
      id="top"
      ref={ref}
      onPointerMove={onMove}
      className="emerald-noise relative isolate overflow-hidden text-marble"
    >
      <Curtain show={first}>
        <Logo className="scale-150" />
      </Curtain>

      {/* watermark burung seperti di buku menu */}
      <Bird className="pointer-events-none absolute top-1/2 -right-[20%] -z-10 w-[120%] max-w-none -translate-y-1/2 text-gold/[0.05] md:-right-[8%] md:w-[70%]" />

      <div className="mx-auto grid min-h-svh max-w-7xl items-center gap-6 px-4 pt-28 pb-16 sm:px-6 lg:grid-cols-[1.05fr_1fr] lg:gap-4 lg:pt-24 lg:pb-10">
        <motion.div style={{ y: textY, opacity: fade }} className="relative z-10">
          <DrawnBird className="mb-6 h-14 w-auto sm:h-16" delay={D} />
          <h1 ref={titleRef} className="text-[clamp(4.5rem,13vw,9.5rem)] leading-[0.95] font-medium tracking-tight">
            Marquis.
          </h1>
          <Eyebrow className="mt-6 text-gold-soft">Coffee & Eatery · Sumber, Cirebon</Eyebrow>

          <motion.div
            initial={reduce ? false : { opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, ease, delay: 1.25 + D }}
            className="mt-9 flex flex-wrap gap-3"
          >
            <Button
              size="lg"
              nativeButton={false}
              render={<Link href="/menu" />}
              className="group h-12 rounded-full bg-gold px-6 text-base font-semibold text-forest hover:bg-gold-soft"
            >
              {t('Lihat menu', 'See menu')}
              <ArrowRightIcon className="transition-transform duration-300 group-hover:translate-x-1" />
            </Button>
            <Button
              size="lg"
              variant="outline"
              nativeButton={false}
              render={<a href={waLink(t('Halo Marquis, saya mau reservasi meja.', 'Hi Marquis, I would like to book a table.'))} target="_blank" rel="noreferrer" />}
              className="h-12 rounded-full border-gold/40 bg-transparent px-6 text-base text-marble hover:border-gold hover:bg-gold/10 hover:text-marble"
            >
              {t('Reservasi', 'Book a table')}
            </Button>
          </motion.div>

          <motion.ul
            initial={reduce ? false : { opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1, delay: 1.5 + D }}
            className="mt-10 flex flex-wrap items-center gap-x-6 gap-y-3 text-sm text-marble/70"
          >
            <li className="flex items-center gap-2">
              <span className={`relative flex size-2.5`}>
                {status.isOpen && <span className="absolute inset-0 animate-ping rounded-full bg-emerald-300/70" />}
                <span className={`relative size-2.5 rounded-full ${status.isOpen ? 'bg-emerald-300' : 'bg-marble/40'}`} />
              </span>
              {status.text}
            </li>
          </motion.ul>
        </motion.div>

        {/* panggung piring */}
        <motion.div
          style={{ y: stageY }}
          className="relative mx-auto aspect-square w-full max-w-[34rem] lg:max-w-none"
          aria-label={t('Hidangan khas Marquis', 'Marquis signature dishes')}
          role="img"
        >
          {/* cincin emas seperti piring saji */}
          <motion.div
            initial={reduce ? false : { scale: 0.7, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 1.6, ease, delay: 0.2 + D }}
            className="absolute inset-[9%] rounded-full border border-gold/30"
          />
          <motion.div
            initial={reduce ? false : { scale: 0.7, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 1.6, ease, delay: 0.35 + D }}
            className="absolute inset-[15%] rounded-full border border-gold/15 bg-[radial-gradient(circle,rgb(217_164_65/0.12),transparent_70%)]"
          />
          <Plate sizes="(min-width: 1024px) 30vw, 60vw" src="/food/iga-sapi-bakar.webp" alt="Iga Sapi Bakar" className="inset-[17%]" mx={mx} my={my} depth={10} delay={0.4} offset={D} spin={90} />
          <Plate sizes="(min-width: 1024px) 15vw, 32vw" src="/food/classic-tiramisu.webp" alt="Classic Tiramisu" className="top-[2%] left-[0%] w-[36%]" mx={mx} my={my} depth={-22} delay={0.7} offset={D} />
          <Plate sizes="(min-width: 1024px) 8vw, 17vw" src="/food/mont-blanc.webp" alt="Mont Blanc" className="top-[0%] right-[6%] w-[19%]" mx={mx} my={my} depth={28} delay={0.85} offset={D} />
          <Plate sizes="(min-width: 1024px) 16vw, 34vw" src="/food/marquis-soto-betawi.webp" alt="Marquis Soto Betawi" className="right-[-2%] bottom-[6%] w-[38%]" mx={mx} my={my} depth={-16} delay={1} offset={D} />
          <Plate sizes="(min-width: 1024px) 7vw, 15vw" src="/food/ube-matcha-latte.webp" alt="Ube Matcha Latte" className="bottom-[2%] left-[8%] w-[17%]" mx={mx} my={my} depth={34} delay={1.15} offset={D} />

        </motion.div>
      </div>

      <style>{`@keyframes spin{to{transform:rotate(360deg)}}`}</style>
    </section>
  )
}
