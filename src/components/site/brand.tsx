import { BIRD_PATHS, BIRD_VIEWBOX } from '@/data/bird'
import { cn } from '@/lib/utils'

/** Burung Marquis statis (vektor). */
export function Bird({ className, title }: { className?: string; title?: string }) {
  return (
    <svg viewBox={BIRD_VIEWBOX} className={className} role={title ? 'img' : undefined} aria-hidden={title ? undefined : true}>
      {title && <title>{title}</title>}
      <path fill="currentColor" fillRule="evenodd" d={BIRD_PATHS.join('')} />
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
        </span>{' '}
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
