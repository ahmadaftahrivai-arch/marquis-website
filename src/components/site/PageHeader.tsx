import { motion } from 'motion/react'
import { Eyebrow } from './brand'
import { responsive } from '@/lib/img'

const ease = [0.16, 1, 0.3, 1] as const

/** Kepala halaman dalam (Layanan, Galeri, Kontak): latar foto buram + judul besar. */
export function PageHeader({ eyebrow, title, image }: { eyebrow: string; title: string; image: string }) {
  return (
    <section className="relative isolate overflow-hidden bg-forest pt-36 pb-20 text-marble sm:pt-44 sm:pb-24">
      <motion.img
        {...responsive(image, '100vw')}
        alt=""
        initial={{ scale: 1.15, opacity: 0 }}
        animate={{ scale: 1, opacity: 0.4 }}
        transition={{ duration: 1.6, ease }}
        className="absolute inset-0 -z-20 size-full object-cover"
      />
      <div className="absolute inset-0 -z-10 bg-gradient-to-b from-forest/70 via-forest/60 to-forest" />
      <div className="mx-auto max-w-6xl px-4 text-center sm:px-6">
        <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, ease, delay: 0.1 }}>
          <Eyebrow className="text-gold-soft">{eyebrow}</Eyebrow>
        </motion.div>
        <h1 className="mt-4 overflow-hidden pb-[0.1em] text-[clamp(3.2rem,10vw,7rem)] leading-none font-medium">
          <motion.span className="block" initial={{ y: '105%' }} animate={{ y: 0 }} transition={{ duration: 1, ease, delay: 0.2 }}>
            <em className="text-gold-shine">{title}</em>
          </motion.span>
        </h1>
      </div>
    </section>
  )
}
