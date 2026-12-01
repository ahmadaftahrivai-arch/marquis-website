import { useEffect, useRef } from 'react'
import { animate, createTimeline, stagger, svg } from 'animejs'
import { BIRD_PATHS, BIRD_VIEWBOX } from '@/data/bird'
import { cn } from '@/lib/utils'

const reduced = () =>
  typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches

/** Burung Marquis statis (vektor). */
export function Bird({ className, title }: { className?: string; title?: string }) {
  return (
    <svg viewBox={BIRD_VIEWBOX} className={className} role={title ? 'img' : undefined} aria-hidden={title ? undefined : true}>
      {title && <title>{title}</title>}
      <path fill="currentColor" fillRule="evenodd" d={BIRD_PATHS.join('')} />
    </svg>
  )
}

/**
 * Burung yang "digambar" garis demi garis lalu terisi emas (anime.js createDrawable),
 * kemudian melayang pelan naik-turun.
 */
export function DrawnBird({ className, delay = 0 }: { className?: string; delay?: number }) {
  const ref = useRef<SVGSVGElement>(null)

  useEffect(() => {
    const el = ref.current
    if (!el) return
    const paths = el.querySelectorAll<SVGPathElement>('path')
    if (reduced()) {
      paths.forEach((p) => {
        p.style.fillOpacity = '1'
        p.style.strokeOpacity = '0'
      })
      return
    }
    const drawables = svg.createDrawable(paths)
    const tl = createTimeline({ delay: 300 + delay * 1000 })
    tl.add(drawables, { draw: ['0 0', '0 1'], duration: 1600, ease: 'inOut(3)', delay: stagger(180) })
      .add(paths, { fillOpacity: [0, 1], duration: 900, ease: 'out(2)' }, '-=500')
      .add(paths, { strokeOpacity: [1, 0], duration: 600 }, '<<')
    const float = animate(el, {
      y: [-6, 6],
      rotate: [-1.5, 1.5],
      duration: 3400,
      ease: 'inOutSine',
      alternate: true,
      loop: true,
      delay: 2400 + delay * 1000,
    })
    return () => {
      tl.revert()
      float.revert()
    }
  }, [delay])

  return (
    <svg ref={ref} viewBox={BIRD_VIEWBOX} className={className} aria-hidden overflow="visible">
      <defs>
        <linearGradient id="gold-grad" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#f1d38d" />
          <stop offset="0.45" stopColor="#d9a441" />
          <stop offset="1" stopColor="#9a6d22" />
        </linearGradient>
      </defs>
      {BIRD_PATHS.map((d, i) => (
        <path
          key={i}
          d={d}
          fill="url(#gold-grad)"
          fillRule="evenodd"
          stroke="#ecc97c"
          strokeWidth={1.4}
          style={{ fillOpacity: 0 }}
        />
      ))}
    </svg>
  )
}

/** Logo lengkap: burung + wordmark MARQUIS + "Coffee & Eatery". */
export function Logo({ className, tone = 'light' }: { className?: string; tone?: 'light' | 'dark' }) {
  return (
    <span className={cn('flex items-center gap-2.5', className)}>
      <Bird className="h-7 w-auto text-gold" />
      <span className="flex flex-col leading-none">
        <span
          className={cn(
            'font-heading text-[1.35rem] font-semibold tracking-[0.08em]',
            tone === 'light' ? 'text-gold-soft' : 'text-emerald',
          )}
        >
          <span className="text-[1.15em]">M</span>ARQUIS
        </span>
        <span className={cn('mt-0.5 text-[0.6rem] tracking-[0.32em] uppercase', tone === 'light' ? 'text-marble/70' : 'text-ink/60')}>
          Coffee & Eatery
        </span>
      </span>
    </span>
  )
}

/** Pembatas ✦ emas seperti di setiap judul buku menu. */
export function Sparkle({ className }: { className?: string }) {
  return (
    <span className={cn('flex items-center gap-3 text-gold', className)} aria-hidden>
      <span className="h-px w-12 bg-gradient-to-r from-transparent to-current" />
      <svg viewBox="0 0 24 24" className="size-3.5">
        <path fill="currentColor" d="M12 0c.6 6.4 5.6 11.4 12 12-6.4.6-11.4 5.6-12 12-.6-6.4-5.6-11.4-12-12C6.4 11.4 11.4 6.4 12 0Z" />
      </svg>
      <span className="h-px w-12 bg-gradient-to-l from-transparent to-current" />
    </span>
  )
}

export function Eyebrow({ children, className }: { children: React.ReactNode; className?: string }) {
  return (
    <p className={cn('text-[0.7rem] font-semibold tracking-[0.3em] uppercase', className)}>{children}</p>
  )
}
