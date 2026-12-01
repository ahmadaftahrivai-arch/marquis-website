import { useEffect, useSyncExternalStore, type AnchorHTMLAttributes, type MouseEvent } from 'react'

/** Router mini berbasis History API: cukup untuk 3 halaman tanpa library tambahan. */
const listeners = new Set<() => void>()
const subscribe = (fn: () => void) => {
  listeners.add(fn)
  window.addEventListener('popstate', fn)
  return () => {
    listeners.delete(fn)
    window.removeEventListener('popstate', fn)
  }
}

export function usePath() {
  return useSyncExternalStore(subscribe, () => window.location.pathname)
}

export function navigate(to: string) {
  const url = new URL(to, window.location.href)
  if (url.pathname === window.location.pathname && url.hash) {
    document.getElementById(url.hash.slice(1))?.scrollIntoView({ behavior: 'smooth' })
    history.replaceState(null, '', url.pathname + url.hash)
    return
  }
  history.pushState(null, '', url.pathname + url.hash)
  listeners.forEach((l) => l())
  // tunggu halaman baru dirender, lalu ke anchor atau ke atas
  const land = () => {
    const el = url.hash ? document.getElementById(url.hash.slice(1)) : null
    if (el) el.scrollIntoView()
    else window.scrollTo(0, 0)
  }
  requestAnimationFrame(() => requestAnimationFrame(land))
  // beberapa section (mis. Signature) mengukur tingginya setelah tampil: ulangi sekali
  if (url.hash) setTimeout(land, 450)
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
