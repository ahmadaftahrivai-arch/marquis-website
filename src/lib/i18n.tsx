import { useSyncExternalStore } from 'react'

/** Dwibahasa sederhana tanpa library: ID (default) dan EN, disimpan di perangkat pengunjung. */
export type Lang = 'id' | 'en'
export type Tx = { id: string; en: string }

const KEY = 'marquis-lang'
const read = (): Lang => {
  try {
    const v = localStorage.getItem(KEY)
    if (v === 'id' || v === 'en') return v
  } catch {
    /* penyimpanan diblokir: pakai default */
  }
  return 'id'
}

let lang: Lang = typeof window === 'undefined' ? 'id' : read()
const listeners = new Set<() => void>()
if (typeof document !== 'undefined') document.documentElement.lang = lang

export function setLang(next: Lang) {
  if (next === lang) return
  lang = next
  try {
    localStorage.setItem(KEY, next)
  } catch {
    /* abaikan */
  }
  document.documentElement.lang = next
  listeners.forEach((l) => l())
}

const subscribe = (fn: () => void) => {
  listeners.add(fn)
  return () => listeners.delete(fn)
}

export function useLang() {
  return useSyncExternalStore(subscribe, () => lang, () => 'id' as Lang)
}

/** `t('teks id', 'english text')` atau `t({ id, en })`. */
export function useT() {
  const l = useLang()
  function t(id: string, en: string): string
  function t(tx: Tx): string
  function t(a: string | Tx, b?: string) {
    if (typeof a === 'object') return a[l]
    return l === 'en' ? (b ?? a) : a
  }
  return t
}
