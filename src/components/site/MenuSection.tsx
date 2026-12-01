import { useDeferredValue, useEffect, useMemo, useRef, useState } from 'react'
import { AnimatePresence, LayoutGroup, motion } from 'motion/react'
import { ChefHatIcon, FlameIcon, SearchIcon, SnowflakeIcon, CoffeeIcon, XIcon } from 'lucide-react'
import { Input } from '@/components/ui/input'
import { categories, allItems, formatK, formatRp, type Item } from '@/data/menu'
import { waLink } from '@/data/site'
import { cn } from '@/lib/utils'

import { Reveal } from './motion'

const norm = (s: string) => s.toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '')

type Filter = 'chef' | 'spicy'

function Row({ item, delay, reserve = true }: { item: Item & { category?: string }; delay: number; reserve?: boolean }) {
  return (
    <motion.li
      layout="position"
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1], delay }}
      className="group flex gap-4 border-b border-dashed border-ink/15 py-5"
    >
      {item.img ? (
        <img
          src={item.img}
          alt=""
          loading="lazy"
          className="plate-shadow-soft size-16 shrink-0 object-contain transition-transform duration-500 group-hover:scale-125 group-hover:-rotate-12 sm:size-20"
        />
      ) : reserve ? (
        <span className="hidden size-16 shrink-0 sm:block sm:size-20" aria-hidden />
      ) : null}
      <div className="min-w-0 flex-1">
        <div className="flex items-baseline gap-3">
          <h4 className="font-heading text-lg leading-snug text-emerald sm:text-xl">
            {item.name}
          </h4>
          <span className="mt-2 h-px min-w-6 flex-1 border-b border-dotted border-ink/25" aria-hidden />
          <span className="font-heading text-lg whitespace-nowrap text-gold-deep" aria-label={formatRp(item.price)}>
            {item.variants ? <span className="mr-1 text-xs text-ink/45">mulai</span> : null}
            {formatK(item.price)}
          </span>
        </div>
        {item.variants && (
          <ul className="mt-2 flex flex-wrap gap-1.5">
            {item.variants.map((v) => (
              <li key={v.code} className="rounded-full border border-ink/15 px-2.5 py-1 text-xs text-ink/75">
                {v.label} <span className="text-gold-deep">{formatK(v.price)}</span>
              </li>
            ))}
          </ul>
        )}
        {(item.chef || item.spicy || item.iced || item.hot) && (
          <div className="mt-2.5 flex flex-wrap items-center gap-1.5 text-[11px]">
            {item.chef && (
              <span className="inline-flex items-center gap-1 rounded-full bg-emerald px-2 py-0.5 font-medium text-gold-soft">
                <ChefHatIcon className="size-3" /> Chef
              </span>
            )}
            {item.spicy && (
              <span className="inline-flex items-center gap-1 rounded-full bg-[#b4321e]/10 px-2 py-0.5 font-medium text-[#9c2a17]">
                <FlameIcon className="size-3" /> Pedas
              </span>
            )}
            {item.iced && (
              <span className="inline-flex items-center gap-1 rounded-full bg-sky-900/[0.07] px-2 py-0.5 text-sky-900">
                <SnowflakeIcon className="size-3" /> Iced
              </span>
            )}
            {item.hot && (
              <span className="inline-flex items-center gap-1 rounded-full bg-amber-800/[0.08] px-2 py-0.5 text-amber-900">
                <CoffeeIcon className="size-3" /> Hot
              </span>
            )}
          </div>
        )}
      </div>
    </motion.li>
  )
}

export function MenuSection() {
  const [active, setActive] = useState(categories[0].id)
  const [query, setQuery] = useState('')
  const [filters, setFilters] = useState<Filter[]>([])
  const q = useDeferredValue(query)
  const searchRef = useRef<HTMLInputElement>(null)
  const topRef = useRef<HTMLDivElement>(null)

  // tekan "/" untuk langsung mencari
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      const t = e.target as HTMLElement
      if (e.key === '/' && !/input|textarea|select/i.test(t.tagName)) {
        e.preventDefault()
        searchRef.current?.focus()
      }
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [])

  const passes = (i: Item) =>
    (!filters.includes('chef') || i.chef) && (!filters.includes('spicy') || i.spicy)

  const searching = q.trim().length > 0 || filters.length > 0
  const results = useMemo(() => {
    if (!searching) return []
    const nq = norm(q.trim())
    return allItems.filter(
      (i) =>
        passes(i) &&
        (!nq ||
          norm(i.name).includes(nq) ||
          norm(i.desc ?? '').includes(nq) ||
          (i.code ?? '').includes(nq) ||
          norm(i.group ?? '').includes(nq) ||
          i.variants?.some((v) => norm(v.label).includes(nq) || v.code.includes(nq))),
    )
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [q, filters, searching])

  const cat = categories.find((c) => c.id === active)!
  const toggle = (f: Filter) => setFilters((fs) => (fs.includes(f) ? fs.filter((x) => x !== f) : [...fs, f]))
  const pick = (id: string) => {
    setActive(id)
    setQuery('')
    setFilters([])
    const top = topRef.current?.getBoundingClientRect().top ?? 0
    if (top < 0) topRef.current?.scrollIntoView({ behavior: 'smooth' })
  }

  const grouped = useMemo(() => {
    const m = new Map<string, typeof results>()
    results.forEach((r) => m.set(r.category, [...(m.get(r.category) ?? []), r]))
    return [...m.entries()]
  }, [results])

  return (
    <section id="menu" className="relative bg-paper py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <Reveal className="text-center">
          <h2 className="text-4xl font-medium text-emerald sm:text-6xl">Menu</h2>
        </Reveal>
      </div>

      <div ref={topRef} className="scroll-mt-[4.5rem]" />
      {/* panel kontrol menempel saat menggulir */}
      <div className="sticky top-[4.5rem] z-30 mt-10 border-y border-ink/10 bg-paper/90 backdrop-blur-xl">
        <div className="mx-auto max-w-6xl px-4 pt-3 sm:px-6">
          <div className="flex items-center gap-2">
            <div className="relative flex-1 lg:max-w-sm">
              <SearchIcon className="pointer-events-none absolute top-1/2 left-3.5 size-4 -translate-y-1/2 text-ink/45" />
              <Input
                ref={searchRef}
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Cari menu…"
                aria-label="Cari menu"
                className="h-11 rounded-full border-ink/15 bg-white/70 pr-12 pl-10 text-base sm:text-sm [&::-webkit-search-cancel-button]:hidden"
              />
              {query ? (
                <button
                  onClick={() => setQuery('')}
                  aria-label="Hapus pencarian"
                  className="absolute top-1/2 right-2 flex size-8 -translate-y-1/2 items-center justify-center rounded-full text-ink/55 hover:bg-ink/5"
                >
                  <XIcon className="size-4" />
                </button>
              ) : (
                <kbd className="pointer-events-none absolute top-1/2 right-3 hidden -translate-y-1/2 rounded border border-ink/15 px-1.5 font-mono text-[11px] text-ink/45 lg:block">
                  /
                </kbd>
              )}
            </div>
            {(
              [
                ['chef', 'Pilihan chef', 'Chef', ChefHatIcon],
                ['spicy', 'Bisa pedas', 'Pedas', FlameIcon],
              ] as const
            ).map(([f, label, short, Icon]) => (
              <button
                key={f}
                onClick={() => toggle(f)}
                aria-pressed={filters.includes(f)}
                aria-label={label}
                className={cn(
                  'inline-flex h-11 shrink-0 items-center gap-1.5 rounded-full border px-3.5 text-xs font-medium whitespace-nowrap transition-colors',
                  filters.includes(f) ? 'border-emerald bg-emerald text-gold-soft' : 'border-ink/15 bg-white/40 text-ink/70 hover:border-emerald/40',
                )}
              >
                <Icon className="size-3.5" />
                <span className="sm:hidden">{short}</span>
                <span className="hidden sm:inline">{label}</span>
              </button>
            ))}
          </div>

          <LayoutGroup id="menu-tabs">
            <div role="tablist" aria-label="Kategori menu" className="no-scrollbar -mx-4 mt-2 flex gap-1 overflow-x-auto px-4 pb-2.5 sm:mx-0 sm:px-0">
              {categories.map((c) => {
                const on = !searching && c.id === active
                return (
                  <button
                    key={c.id}
                    role="tab"
                    aria-selected={on}
                    onClick={(e) => {
                      pick(c.id)
                      const btn = e.currentTarget
                      const box = btn.parentElement
                      box?.scrollTo({ left: btn.offsetLeft - box.clientWidth / 2 + btn.clientWidth / 2, behavior: 'smooth' })
                    }}
                    className={cn(
                      'relative h-10 shrink-0 rounded-full px-4 text-sm whitespace-nowrap transition-colors',
                      on ? 'text-gold-soft' : 'text-ink/70 hover:text-emerald',
                    )}
                  >
                    {on && (
                      <motion.span layoutId="menu-pill" className="absolute inset-0 rounded-full bg-emerald" transition={{ type: 'spring', stiffness: 420, damping: 34 }} />
                    )}
                    <span className="relative">{c.label}</span>
                  </button>
                )
              })}
            </div>
          </LayoutGroup>
        </div>
      </div>

      <div className="mx-auto mt-10 max-w-6xl px-4 sm:px-6">
        <AnimatePresence mode="wait">
          {searching ? (
            <motion.div key="search" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
              <p className="text-sm text-ink/60" aria-live="polite">
                {results.length ? `${results.length} menu ditemukan` : 'Belum ketemu.'}
              </p>
              {results.length === 0 && (
                <div className="mt-10 rounded-2xl border border-dashed border-ink/20 p-10 text-center">
                  <p className="font-heading text-2xl text-emerald">Menu “{q}” belum ada di daftar kami.</p>
                  <p className="mt-2 text-ink/60">
                    Coba kata lain, atau{' '}
                    <a className="text-gold-deep underline underline-offset-4" href={waLink(`Halo Marquis, apakah ada menu ${q}?`)} target="_blank" rel="noreferrer">
                      tanya langsung lewat WhatsApp
                    </a>
                    .
                  </p>
                </div>
              )}
              {grouped.map(([cid, items]) => (
                <div key={cid} className="mt-8">
                  <h3 className="text-xs font-semibold tracking-[0.25em] text-gold-deep uppercase">
                    {categories.find((c) => c.id === cid)?.label}
                  </h3>
                  <ul className="grid gap-x-14 md:grid-cols-2">
                    {items.map((it, i) => (
                      <Row key={it.name + cid} item={it} delay={Math.min(i, 8) * 0.03} reserve={items.some((x) => x.img)} />
                    ))}
                  </ul>
                </div>
              ))}
            </motion.div>
          ) : (
            <motion.div key={cat.id} initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -8 }} transition={{ duration: 0.4 }}>
              <div className="flex items-center gap-5">
                <img src={cat.cover} alt="" className="plate-shadow-soft size-20 object-contain sm:size-24" />
                <div>
                  <h3 className="text-3xl text-emerald sm:text-4xl">{cat.label}</h3>
                </div>
              </div>
              {cat.groups.map((g, gi) => (
                <div key={g.title ?? gi} className="mt-10">
                  {g.title && (
                    <div className="flex flex-wrap items-baseline gap-x-4 gap-y-1">
                      <h4 className="font-heading text-2xl text-gold-deep italic">{g.title}</h4>
                      {g.note && <span className="text-sm text-ink/55">{g.note}</span>}
                    </div>
                  )}
                  <ul className="grid gap-x-14 md:grid-cols-2">
                    {g.items.map((it, i) => (
                      <Row key={it.name} item={it} delay={Math.min(i, 10) * 0.035} reserve={g.items.some((x) => x.img)} />
                    ))}
                  </ul>
                </div>
              ))}
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  )
}
