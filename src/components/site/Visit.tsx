import { ArrowUpRightIcon, MessageCircleIcon } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { hours, igLink, mapsEmbed, mapsUrl, openStatus, site, waLink } from '@/data/site'
import { Bird, Logo } from './brand'
import { Reveal } from './motion'

export function Visit() {
  const status = openStatus()
  return (
    <section id="kunjungi" className="bg-paper py-24 sm:py-32">
      <div className="mx-auto grid max-w-6xl items-center gap-12 px-4 sm:px-6 lg:grid-cols-2 lg:gap-16">
        <Reveal>
          <h2 className="text-4xl font-medium text-emerald sm:text-6xl">
            <em className="text-gold-deep">Kunjungi</em> kami
          </h2>

          <p className="mt-8 text-lg leading-relaxed text-ink/75">
            {site.address}
            <br />
            {site.area}
          </p>

          <dl className="mt-6 max-w-xs space-y-1.5">
            {hours.map((h, i) => (
              <div key={h.label} className={`flex justify-between ${i === status.rowIndex ? 'font-semibold text-emerald' : 'text-ink/60'}`}>
                <dt>{h.label}</dt>
                <dd className="tabular-nums">
                  {String(h.open).padStart(2, '0')}.00 – {h.close}.00
                </dd>
              </div>
            ))}
          </dl>
          <p className="mt-4 inline-flex items-center gap-2 text-sm text-ink/70">
            <span className={`size-2 rounded-full ${status.isOpen ? 'bg-emerald-500' : 'bg-ink/30'}`} />
            {status.isOpen ? 'Buka sekarang' : 'Sedang tutup'}
          </p>

          <div id="reservasi" className="mt-10 flex scroll-mt-28 flex-wrap gap-3">
            <Button
              nativeButton={false}
              render={<a href={waLink('Halo Marquis, saya mau reservasi meja.')} target="_blank" rel="noreferrer" />}
              className="h-12 rounded-full bg-emerald px-6 text-base font-semibold text-gold-soft hover:bg-emerald-2"
            >
              <MessageCircleIcon /> Reservasi
            </Button>
            <Button
              variant="outline"
              nativeButton={false}
              render={<a href={mapsUrl} target="_blank" rel="noreferrer" />}
              className="group h-12 rounded-full border-ink/20 bg-transparent px-6 text-base"
            >
              Petunjuk arah <ArrowUpRightIcon className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </Button>
          </div>
        </Reveal>

        <Reveal delay={0.1}>
          <div className="overflow-hidden rounded-[2rem] border border-ink/10 bg-white shadow-[0_40px_80px_-40px_rgb(7_42_33/0.4)]">
            <iframe
              title="Peta lokasi Marquis Coffee & Eatery"
              src={mapsEmbed}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className="aspect-square w-full grayscale-[35%] sepia-[15%] sm:aspect-[4/3] lg:aspect-square"
            />
          </div>
        </Reveal>
      </div>
    </section>
  )
}

export function Footer() {
  return (
    <footer className="relative overflow-hidden bg-forest pt-16 pb-28 text-marble md:pb-12">
      <Bird className="pointer-events-none absolute -right-24 -bottom-24 w-[32rem] text-gold/[0.06]" />
      <div className="relative mx-auto flex max-w-6xl flex-col gap-8 px-4 sm:flex-row sm:items-center sm:justify-between sm:px-6">
        <Logo />
        <div className="flex gap-6 text-sm text-marble/70">
          <a className="hover:text-gold-soft" href={waLink()} target="_blank" rel="noreferrer">
            WhatsApp
          </a>
          <a className="hover:text-gold-soft" href={igLink} target="_blank" rel="noreferrer">
            Instagram
          </a>
          <a className="hover:text-gold-soft" href={mapsUrl} target="_blank" rel="noreferrer">
            Maps
          </a>
        </div>
      </div>
      <p className="relative mx-auto mt-12 max-w-6xl px-4 text-xs text-marble/40 sm:px-6">Konsep portofolio · bukan situs resmi Marquis</p>
    </footer>
  )
}
