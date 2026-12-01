import { PageHeader } from '@/components/site/PageHeader'
import { Visit } from '@/components/site/Visit'
import { useT } from '@/lib/i18n'
import { useTitle } from '@/lib/router'

export function ContactPage() {
  const t = useT()
  useTitle(`${t('Kontak', 'Contact')} · Marquis Coffee & Eatery`)
  return (
    <>
      <PageHeader eyebrow={t('Kunjungi kami', 'Visit us')} title={t('Kontak', 'Contact us')} image="/gallery/bar-lorong.webp" />
      <Visit />
    </>
  )
}
