import { GalleryGrid } from '@/components/site/Spaces'
import { PageHeader } from '@/components/site/PageHeader'
import { useT } from '@/lib/i18n'
import { useTitle } from '@/lib/router'

export function GalleryPage() {
  const t = useT()
  useTitle(`${t('Galeri', 'Gallery')} · Marquis Coffee & Eatery`)
  return (
    <>
      <PageHeader eyebrow={t('Suasana', 'Ambience')} title={t('Galeri', 'Gallery')} image="/gallery/jendela-kolam.webp" />
      <GalleryGrid />
    </>
  )
}
