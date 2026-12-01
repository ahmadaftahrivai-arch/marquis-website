import manifest from '@/data/images.json'

type Entry = { w: number; v: [string, number][] }
const data = manifest as unknown as Record<string, Entry>

/**
 * Atribut gambar responsif: browser memilih versi terkecil yang cukup tajam.
 * `sizes` = lebar tampil gambar di layar, mis. '80px' atau '(min-width: 768px) 25vw, 50vw'.
 *   <img {...responsive('/gallery/x.webp', '50vw')} alt="" />
 */
export function responsive(src: string, sizes: string) {
  const e = data[src]
  if (!e || e.v.length === 0) return { src }
  return {
    src,
    srcSet: [...e.v.map(([p, w]) => `${p} ${w}w`), `${src} ${e.w}w`].join(', '),
    sizes,
  }
}
