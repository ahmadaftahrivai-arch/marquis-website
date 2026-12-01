import { motion } from 'motion/react'
import { ChefHatIcon, CoffeeIcon, FlameIcon, SnowflakeIcon } from 'lucide-react'
import { formatK, formatRp, type Item } from '@/data/menu'
import { useT } from '@/lib/i18n'
import { responsive } from '@/lib/img'

export function MenuRow({ item, delay, reserve = true }: { item: Item & { category?: string }; delay: number; reserve?: boolean }) {
  const t = useT()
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
          {...responsive(item.img, '80px')}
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
            {item.variants ? <span className="mr-1 text-xs text-ink/45">{t('mulai', 'from')}</span> : null}
            {formatK(item.price)}
          </span>
        </div>
        {item.variants && (
          <ul className="mt-2 flex flex-wrap gap-1.5">
            {item.variants.map((v) => (
              <li key={v.code} className="rounded-full border border-ink/15 px-2.5 py-1 text-xs text-ink/75">
                {t(v.label)} <span className="text-gold-deep">{formatK(v.price)}</span>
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
                <FlameIcon className="size-3" /> {t('Pedas', 'Spicy')}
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
