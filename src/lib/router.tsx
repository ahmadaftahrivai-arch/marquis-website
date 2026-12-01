import { useEffect, useSyncExternalStore, type AnchorHTMLAttributes, type MouseEvent } from 'react'

/**
 * Router mini berbasis History API, dengan transisi antarhalaman.
 *
 * URL berganti langsung, tetapi halaman yang DITAMPILKAN (`usePath`) baru berganti
 * setelah tirai transisi menutup layar (`commitPath`). Tanpa lapisan transisi
 * (atau saat reduced motion) halaman langsung berganti.
 */
type Phase = 'idle' | 'cover' | 'reveal'

let shown = typeof window === 'undefined' ? '/' : window.location.pathname
let phase: Phase = 'idle'
let target = shown
let pendingHash = ''
let transitionsOn = false

const listeners = new Set<() => void>()
const emit = () => listeners.forEach((l) => l())
const subscribe = (fn: () => void) => {
  listeners.add(fn)
  return () => listeners.delete(fn)
}

const reduced = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches

/** Gulir ke anchor (atau ke atas) setelah halaman baru dirender. */
function land(hash: string) {
  const go = () => {
    const el = hash ? document.getElementById(hash.slice(1)) : null
    if (el) el.scrollIntoView()
    else window.scrollTo(0, 0)
  }
  requestAnimationFrame(() => requestAnimationFrame(go))
  // beberapa section mengukur tingginya setelah tampil: ulangi sekali
  if (hash) setTimeout(go, 450)
}

/** Mulai pindah ke URL yang sekarang ada di address bar. */
function begin(hash: string) {
  const next = window.location.pathname
  if (next === shown && phase === 'idle') return
  target = next
  pendingHash = hash
  if (!transitionsOn || reduced()) {
    shown = next
    emit()
    land(hash)
    return
  }
  phase = 'cover'
  emit()
}

/** Dipanggil lapisan transisi saat tirai sudah menutup layar penuh. */
export function commitPath() {
  shown = target
  phase = 'reveal'
  emit()
  land(pendingHash)
}

/** Dipanggil lapisan transisi saat tirai sudah terangkat. */
export function endTransition() {
  phase = 'idle'
  emit()
  // tombol kembali ditekan berkali-kali selama transisi: kejar URL terbaru
  if (window.location.pathname !== shown) begin(window.location.hash)
}

/** Lapisan transisi mendaftar diri; tanpa itu halaman berganti instan. */
export function useTransitionLayer() {
  useEffect(() => {
    transitionsOn = true
    return () => {
      transitionsOn = false
    }
  }, [])
  return {
    phase: useSyncExternalStore(subscribe, () => phase),
    target: useSyncExternalStore(subscribe, () => target),
  }
}

if (typeof window !== 'undefined') {
  window.addEventListener('popstate', () => begin(window.location.hash))
}

/** Path halaman yang sedang ditampilkan. */
export function usePath() {
  return useSyncExternalStore(subscribe, () => shown)
}

export function navigate(to: string) {
  const url = new URL(to, window.location.href)
  if (url.pathname === window.location.pathname) {
    // halaman yang sama: cukup gulir, tanpa transisi
    if (url.hash) {
      document.getElementById(url.hash.slice(1))?.scrollIntoView({ behavior: 'smooth' })
      history.replaceState(null, '', url.pathname + url.hash)
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' })
    }
    return
  }
  history.pushState(null, '', url.pathname + url.hash)
  begin(url.hash)
}

export function Link({ href = '/', onClick, ...props }: AnchorHTMLAttributes<HTMLAnchorElement>) {
  const handle = (e: MouseEvent<HTMLAnchorElement>) => {
    onClick?.(e)
    if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || props.target) return
    e.preventDefault()
    navigate(href)
  }
  return <a href={href} onClick={handle} {...props} />
}

/** Judul tab mengikuti halaman. */
export function useTitle(title: string) {
  useEffect(() => {
    document.title = title
  }, [title])
}
