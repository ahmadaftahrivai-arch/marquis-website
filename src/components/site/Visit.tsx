import { ArrowRightIcon, ArrowUpRightIcon, MapPinIcon, MessageCircleIcon, PhoneIcon } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { hours, igLink, mapsEmbed, mapsUrl, openStatus, site, waLink } from '@/data/site'
import { Bird, Logo } from './brand'
import { Link } from '@/lib/router'
import { Reveal } from './motion'
import { useLang, useT } from '@/lib/i18n'

/** Isi halaman /kontak: alamat, jam buka, tombol, peta, dan kartu kontak. */
export function Visit() {
  const t = useT()
  const status = openStatus(useLang())
  const contacts = [
    { href: waLink(), label: 'WhatsApp', value: site.phone, icon: <MessageCircleIcon className="size-5" /> },
    { href: `tel:${site.phone.replace(/-/g, '')}`, label: t('Telepon', 'Phone'), value: site.phone, icon: <PhoneIcon className="size-5" /> },
    { href: igLink, label: 'Instagram', value: `@${site.instagram}`, icon: <InstagramIcon /> },
  ]
  return (
    <section className="bg-paper py-20 sm:py-28">
      <div className="mx-auto grid max-w-6xl items-center gap-12 px-4 sm:px-6 lg:grid-cols-2 lg:gap-16">
        <Reveal>
          <p className="text-[0.7rem] font-semibold tracking-[0.3em] text-gold-deep uppercase">{t('Alamat', 'Address')}</p>
          <p className="mt-3 text-lg leading-relaxed text-ink/75">
            {site.address}
            <br />
            {site.area}
          </p>

          <p className="mt-8 text-[0.7rem] font-semibold tracking-[0.3em] text-gold-deep uppercase">{t('Jam buka', 'Opening hours')}</p>
          <dl className="mt-3 max-w-xs space-y-1.5">
            {hours.map((h, i) => (
              <div key={h.label.id} className={`flex justify-between ${i === status.rowIndex ? 'font-semibold text-emerald' : 'text-ink/60'}`}>
                <dt>{t(h.label)}</dt>
                <dd className="tabular-nums">
                  {String(h.open).padStart(2, '0')}.00 – {h.close}.00
                </dd>
              </div>
            ))}
          </dl>
          <p className="mt-4 inline-flex items-center gap-2 text-sm text-ink/70">
            <span className={`size-2 rounded-full ${status.isOpen ? 'bg-emerald-500' : 'bg-ink/30'}`} />
            {status.short}
          </p>

          <div className="mt-10 flex flex-wrap gap-3">
            <Button
              nativeButton={false}
              render={<a href={waLink(t('Halo Marquis, saya mau reservasi meja.', 'Hi Marquis, I would like to book a table.'))} target="_blank" rel="noreferrer" />}
              className="h-12 rounded-full bg-emerald px-6 text-base font-semibold text-gold-soft hover:bg-emerald-2"
            >
              <MessageCircleIcon /> {t('Reservasi', 'Book a table')}
            </Button>
            <Button
              variant="outline"
              nativeButton={false}
              render={<a href={mapsUrl} target="_blank" rel="noreferrer" />}
              className="group h-12 rounded-full border-ink/20 bg-transparent px-6 text-base"
            >
              {t('Petunjuk arah', 'Get directions')} <ArrowUpRightIcon className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </Button>
          </div>
        </Reveal>

        <Reveal delay={0.1}>
          <div className="overflow-hidden rounded-[2rem] border border-ink/10 bg-white shadow-[0_40px_80px_-40px_rgb(7_42_33/0.4)]">
            <iframe
              title={t('Peta lokasi Marquis Coffee & Eatery', 'Map of Marquis Coffee & Eatery')}
              src={mapsEmbed}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className="aspect-square w-full grayscale-[35%] sepia-[15%] sm:aspect-[4/3] lg:aspect-square"
            />
          </div>
        </Reveal>
      </div>

      <div className="mx-auto mt-16 grid max-w-6xl gap-4 px-4 sm:grid-cols-3 sm:px-6">
        {contacts.map((c, i) => (
          <Reveal key={c.label} delay={i * 0.06}>
            <a
              href={c.href}
              target={c.href.startsWith('tel:') ? undefined : '_blank'}
              rel="noreferrer"
              className="group flex items-center gap-4 rounded-2xl border border-ink/10 bg-white/60 p-5 transition-colors hover:border-gold/60 hover:bg-white"
            >
              <span className="flex size-12 shrink-0 items-center justify-center rounded-full bg-emerald text-gold-soft transition-transform group-hover:scale-110">{c.icon}</span>
              <span className="min-w-0">
                <span className="block text-xs text-ink/50">{c.label}</span>
                <span className="block truncate font-medium text-emerald">{c.value}</span>
              </span>
              <ArrowUpRightIcon className="ml-auto size-4 shrink-0 text-ink/30 transition-colors group-hover:text-gold-deep" />
            </a>
          </Reveal>
        ))}
      </div>
    </section>
  )
}

/** Band ringkas di beranda yang mengarah ke /kontak. */
export function VisitBand() {
  const t = useT()
  const status = openStatus(useLang())
  return (
    <section className="bg-paper py-24 sm:py-28">
      <Reveal className="mx-auto flex max-w-3xl flex-col items-center px-4 text-center sm:px-6">
        <h2 className="text-4xl font-medium text-emerald sm:text-6xl">
          <em className="text-gold-deep">{t('Kunjungi', 'Visit')}</em> {t('kami', 'us')}
        </h2>
        <p className="mt-6 text-lg leading-relaxed text-ink/70">
          {site.address}, {site.area}
        </p>
        <p className="mt-3 inline-flex items-center gap-2 text-sm text-ink/70">
          <span className={`size-2 rounded-full ${status.isOpen ? 'bg-emerald-500' : 'bg-ink/30'}`} />
          {status.text}
        </p>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <Button
            nativeButton={false}
            render={<a href={waLink(t('Halo Marquis, saya mau reservasi meja.', 'Hi Marquis, I would like to book a table.'))} target="_blank" rel="noreferrer" />}
            className="h-12 rounded-full bg-emerald px-6 text-base font-semibold text-gold-soft hover:bg-emerald-2"
          >
            <MessageCircleIcon /> {t('Reservasi', 'Book a table')}
          </Button>
          <Button
            variant="outline"
            nativeButton={false}
            render={<Link href="/kontak" />}
            className="group h-12 rounded-full border-ink/20 bg-transparent px-6 text-base"
          >
            {t('Kontak & peta', 'Contact & map')} <ArrowRightIcon className="transition-transform group-hover:translate-x-1" />
          </Button>
        </div>
      </Reveal>
    </section>
  )
}

const footerNav = [
  { href: '/', label: { id: 'Beranda', en: 'Home' } },
  { href: '/menu', label: { id: 'Menu', en: 'Menu' } },
  { href: '/layanan', label: { id: 'Layanan', en: 'Services' } },
  { href: '/galeri', label: { id: 'Galeri', en: 'Gallery' } },
  { href: '/kontak', label: { id: 'Kontak', en: 'Contact' } },
]

function FooterTitle({ children }: { children: string }) {
  return <p className="mb-4 text-[0.7rem] font-semibold tracking-[0.28em] text-gold-soft uppercase">{children}</p>
}

export function Footer() {
  const t = useT()
  const year = new Date().getFullYear()
  const link = 'transition-colors hover:text-gold-soft'
  return (
    <footer className="relative overflow-hidden bg-forest pt-20 pb-28 text-marble md:pb-10">
      <Bird className="pointer-events-none absolute -right-24 -bottom-24 w-[32rem] text-gold/[0.06]" />
      <div className="relative mx-auto max-w-6xl px-4 sm:px-6">
        <div className="grid grid-cols-2 gap-x-6 gap-y-12 md:grid-cols-[1.4fr_1fr_1fr_1.2fr] md:gap-8">
          <div className="col-span-2 md:col-span-1">
            <Logo />
            <p className="mt-5 max-w-xs text-sm leading-relaxed text-marble/60">
              {t('Tempat semua orang datang, berkumpul, dan merayakan hari spesial.', 'A place for everyone to gather and celebrate special days.')}
            </p>
            <div className="mt-6 flex gap-2">
              {[
                { href: waLink(), label: 'WhatsApp', icon: <MessageCircleIcon className="size-4" /> },
                { href: igLink, label: 'Instagram', icon: <InstagramIcon /> },
                { href: mapsUrl, label: 'Google Maps', icon: <MapPinIcon className="size-4" /> },
              ].map((s) => (
                <a
                  key={s.label}
                  href={s.href}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={s.label}
                  className="flex size-10 items-center justify-center rounded-full border border-marble/15 text-marble/80 transition-colors hover:border-gold hover:bg-gold hover:text-forest"
                >
                  {s.icon}
                </a>
              ))}
            </div>
          </div>

          <nav aria-label="Footer">
            <FooterTitle>{t('Jelajahi', 'Explore')}</FooterTitle>
            <ul className="space-y-2.5 text-sm text-marble/70">
              {footerNav.map((l) => (
                <li key={l.href}>
                  <Link href={l.href} className={link}>
                    {t(l.label)}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div>
            <FooterTitle>{t('Jam buka', 'Opening hours')}</FooterTitle>
            <dl className="space-y-2.5 text-sm text-marble/70">
              {hours.map((h) => (
                <div key={h.label.id}>
                  <dt>{t(h.label)}</dt>
                  <dd className="text-marble tabular-nums">
                    {String(h.open).padStart(2, '0')}.00 – {h.close}.00
                  </dd>
                </div>
              ))}
            </dl>
          </div>

          <div className="col-span-2 md:col-span-1">
            <FooterTitle>{t('Kontak', 'Contact')}</FooterTitle>
            <ul className="space-y-2.5 text-sm text-marble/70">
              <li>
                <a className={link} href={waLink()} target="_blank" rel="noreferrer">
                  {site.phone}
                </a>
              </li>
              <li>
                <a className={link} href={igLink} target="_blank" rel="noreferrer">
                  @{site.instagram}
                </a>
              </li>
              <li>
                <a className={`${link} leading-relaxed`} href={mapsUrl} target="_blank" rel="noreferrer">
                  {site.address}
                  <br />
                  {site.area}
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-16 flex flex-col gap-2 border-t border-marble/10 pt-6 text-xs text-marble/40 sm:flex-row sm:justify-between">
          <p>
            © {year} {site.full}
          </p>
          <p>{t('Konsep portofolio · bukan situs resmi Marquis', 'Portfolio concept · not the official Marquis website')}</p>
        </div>
      </div>
    </footer>
  )
}

/** Ikon Instagram sederhana (lucide tidak lagi menyertakan logo merek). */
function InstagramIcon() {
  return (
    <svg viewBox="0 0 24 24" className="size-4" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden>
      <rect x="3" y="3" width="18" height="18" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
    </svg>
  )
}
