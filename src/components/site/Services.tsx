import { motion } from 'motion/react'
import { ArrowUpRightIcon } from 'lucide-react'
import { services, waLink } from '@/data/site'
import { cn } from '@/lib/utils'
import { Eyebrow } from './brand'
import { Reveal, staggerChild, staggerParent } from './motion'

/** Layanan: kartu berbingkai lengkung seperti jendela khas interior Marquis. */
export function Services() {
  return (
    <section id="layanan" className="bg-paper py-24 sm:py-32">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <Reveal className="text-center">
          <Eyebrow className="text-gold-deep">Our services</Eyebrow>
          <h2 className="mt-3 text-4xl font-medium text-emerald sm:text-6xl">
            <em className="text-gold-deep">Layanan</em>
          </h2>
        </Reveal>

        <motion.ul
          variants={staggerParent}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: '-80px' }}
          className="mt-14 grid gap-10 sm:grid-cols-2 lg:grid-cols-3 lg:gap-8"
        >
          {services.map((s) => (
            <motion.li key={s.title} variants={staggerChild} className="group flex flex-col items-center text-center">
              <a
                href={waLink(s.wa)}
                target="_blank"
                rel="noreferrer"
                aria-label={`${s.title}: tanya via WhatsApp`}
                className="relative block w-full max-w-[20rem] overflow-hidden rounded-t-full rounded-b-[1.5rem] bg-emerald p-2 shadow-[0_30px_60px_-30px_rgb(7_42_33/0.5)]"
              >
                <span className="relative block aspect-[3/4] overflow-hidden rounded-t-full rounded-b-[1.1rem] ring-1 ring-gold/40">
                  {s.cutout ? (
                    <span className="emerald-noise flex size-full items-center justify-center">
                      <img src={s.img} alt={s.title} loading="lazy" className="plate-shadow w-[78%] object-contain transition-transform duration-700 ease-out-expo group-hover:scale-110 group-hover:-rotate-6" />
                    </span>
                  ) : (
                    <img src={s.img} alt={s.title} loading="lazy" className="size-full object-cover transition-transform duration-700 ease-out-expo group-hover:scale-110" />
                  )}
                </span>
              </a>
              <h3 className="mt-7 text-3xl text-emerald">{s.title}</h3>
              <p className="mt-2 max-w-[18rem] text-sm leading-relaxed text-ink/60">{s.desc}</p>
              <a
                href={waLink(s.wa)}
                target="_blank"
                rel="noreferrer"
                className={cn(
                  'mt-5 inline-flex items-center gap-1.5 rounded-full border border-emerald/25 px-5 py-2.5 text-sm font-medium text-emerald transition-colors',
                  'hover:border-emerald hover:bg-emerald hover:text-gold-soft',
                )}
              >
                Tanya via WhatsApp <ArrowUpRightIcon className="size-4" />
              </a>
            </motion.li>
          ))}
        </motion.ul>
      </div>
    </section>
  )
}
