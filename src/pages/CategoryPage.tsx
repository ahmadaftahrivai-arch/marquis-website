import { motion } from 'motion/react'
import { ArrowLeftIcon, ArrowRightIcon } from 'lucide-react'
import { categories } from '@/data/menu'
import { MenuRow } from '@/components/site/MenuRow'
import { Link, useTitle } from '@/lib/router'
import { slides } from './MenuHero'
import { useT } from '@/lib/i18n'
import { responsive } from '@/lib/img'

const ease = [0.16, 1, 0.3, 1] as const

export function CategoryPage({ id }: { id: string }) {
  const cat = categories.find((c) => c.id === id)
  const t = useT()
  useTitle(`${cat ? t(cat.label) : 'Menu'} · Marquis Coffee & Eatery`)

  if (!cat) {
    return (
      <section className="flex min-h-svh flex-col items-center justify-center gap-6 bg-paper px-4 text-center">
        <h1 className="text-5xl text-emerald">{t('Kategori tidak ada', 'Category not found')}</h1>
        <Link href="/menu" className="text-gold-deep underline underline-offset-4">
          {t('Lihat semua kategori', 'See all categories')}
        </Link>
      </section>
    )
  }

  const hero = slides.find((s) => s.id === cat.id)?.hero ?? cat.cover
  const order = categories.map((c) => c.id)
  const i = order.indexOf(cat.id)
  const prev = categories[(i - 1 + order.length) % order.length]
  const next = categories[(i + 1) % order.length]

  return (
    <>
      {/* kepala halaman: nama besar + piring */}
      <section className="relative isolate overflow-hidden bg-forest pt-28 pb-16 text-marble sm:pt-32">
        <img {...responsive(hero, '200px')} alt="" className="absolute inset-0 -z-20 size-full scale-125 object-cover opacity-35 blur-3xl saturate-150" />
        <div className="absolute inset-0 -z-10 bg-gradient-to-b from-forest/40 to-forest" />
        <div className="mx-auto flex max-w-6xl flex-col items-center gap-8 px-4 sm:px-6 md:flex-row md:justify-between">
          <div className="text-center md:text-left">
            <Link href={`/menu#${cat.id}`} className="inline-flex items-center gap-2 text-sm text-marble/70 transition-colors hover:text-gold-soft">
              <ArrowLeftIcon className="size-4" /> {t('Semua kategori', 'All categories')}
            </Link>
            <motion.h1
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.9, ease }}
              className="mt-4 text-[clamp(3.2rem,10vw,7.5rem)] leading-none font-medium"
            >
              {t(cat.label)}
            </motion.h1>
          </div>
          <motion.img
            {...responsive(hero, '20rem')}
            alt=""
            initial={{ opacity: 0, rotate: -60, scale: 0.8 }}
            animate={{ opacity: 1, rotate: 0, scale: 1 }}
            transition={{ duration: 1.2, ease }}
            className="plate-shadow size-52 object-contain sm:size-64 md:size-72"
          />
        </div>
      </section>

      {/* daftar menu */}
      <section className="bg-paper pt-6 pb-20 sm:pb-28">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          {cat.groups.map((g, gi) => (
            <div key={g.title ?? gi} className="mt-10">
              {g.title && <h2 className="font-heading text-2xl text-gold-deep italic">{g.title}</h2>}
              <ul className="grid gap-x-14 md:grid-cols-2">
                {g.items.map((it, k) => (
                  <MenuRow key={it.name} item={it} delay={Math.min(k, 10) * 0.04} reserve={g.items.some((x) => x.img)} />
                ))}
              </ul>
            </div>
          ))}

          {/* kategori sebelum / sesudah */}
          <nav className="mt-20 grid grid-cols-2 gap-3" aria-label={t('Kategori lain', 'Other categories')}>
            {[
              { c: prev, dir: 'prev' as const },
              { c: next, dir: 'next' as const },
            ].map(({ c, dir }) => (
              <Link
                key={dir}
                href={`/menu/${c.id}`}
                className={`group flex items-center gap-4 rounded-2xl border border-ink/10 bg-white/50 p-4 transition-colors hover:border-gold/60 sm:p-5 ${dir === 'next' ? 'flex-row-reverse text-right' : ''}`}
              >
                <img {...responsive(slides.find((s) => s.id === c.id)?.hero ?? c.cover, '80px')} alt="" className="size-14 object-contain transition-transform duration-500 group-hover:rotate-12 sm:size-20" />
                <span className="min-w-0">
                  <span className="flex items-center gap-1 text-xs text-ink/50 data-[dir=next]:justify-end" data-dir={dir}>
                    {dir === 'prev' ? <ArrowLeftIcon className="size-3.5" /> : null}
                    {dir === 'prev' ? t('Sebelumnya', 'Previous') : t('Berikutnya', 'Next')}
                    {dir === 'next' ? <ArrowRightIcon className="size-3.5" /> : null}
                  </span>
                  <span className="mt-1 block truncate font-heading text-xl text-emerald sm:text-2xl">{t(c.label)}</span>
                </span>
              </Link>
            ))}
          </nav>
        </div>
      </section>
    </>
  )
}
