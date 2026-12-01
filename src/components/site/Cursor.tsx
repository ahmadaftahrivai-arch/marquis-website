import { useEffect, useState } from 'react'
import { AnimatePresence, motion, useMotionValue, useSpring } from 'motion/react'

type Mode = 'idle' | 'link' | 'label'

/**
 * Kursor custom: titik emas tepat di posisi mouse + lingkaran yang mengikuti halus (kursor asli disembunyikan).
 * - di atas link/tombol: membesar
 * - di atas elemen ber-`data-cursor="Teks"`: jadi bulatan emas berisi teks (mis. "Lihat", "Geser")
 * Aktif hanya di perangkat dengan mouse dan bila animasi tidak dimatikan.
 */
export function Cursor() {
  const [enabled, setEnabled] = useState(false)
  const [mode, setMode] = useState<Mode>('idle')
  const [label, setLabel] = useState('')
  const [visible, setVisible] = useState(false)
  const [down, setDown] = useState(false)

  const x = useMotionValue(-100)
  const y = useMotionValue(-100)
  const sx = useSpring(x, { stiffness: 500, damping: 40, mass: 0.6 })
  const sy = useSpring(y, { stiffness: 500, damping: 40, mass: 0.6 })

  useEffect(() => {
    const mq = window.matchMedia('(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)')
    const update = () => setEnabled(mq.matches)
    update()
    mq.addEventListener('change', update)
    return () => mq.removeEventListener('change', update)
  }, [])

  useEffect(() => {
    if (!enabled) return
    const root = document.documentElement
    root.classList.add('custom-cursor')
    const move = (e: PointerEvent) => {
      if (e.pointerType !== 'mouse') return
      x.set(e.clientX)
      y.set(e.clientY)
      setVisible(true)
    }
    const over = (e: PointerEvent) => {
      const el = e.target as Element | null
      // di dalam iframe (peta) kursor bawaan peta yang dipakai
      if (el?.tagName === 'IFRAME') {
        setVisible(false)
        return
      }
      const tagged = el?.closest<HTMLElement>('[data-cursor]')
      if (tagged) {
        setMode('label')
        setLabel(tagged.dataset.cursor ?? '')
      } else if (el?.closest('a, button, [role="tab"], input, select, textarea, label')) {
        setMode('link')
      } else {
        setMode('idle')
      }
    }
    const leave = () => setVisible(false)
    const press = () => setDown(true)
    const release = () => setDown(false)
    window.addEventListener('pointermove', move, { passive: true })
    document.addEventListener('pointerover', over)
    document.documentElement.addEventListener('pointerleave', leave)
    window.addEventListener('pointerdown', press)
    window.addEventListener('pointerup', release)
    return () => {
      root.classList.remove('custom-cursor')
      window.removeEventListener('pointermove', move)
      document.removeEventListener('pointerover', over)
      document.documentElement.removeEventListener('pointerleave', leave)
      window.removeEventListener('pointerdown', press)
      window.removeEventListener('pointerup', release)
    }
  }, [enabled, x, y])

  if (!enabled) return null

  const size = mode === 'label' ? 84 : mode === 'link' ? 52 : 34
  return (
    <>
    {/* titik presisi: tanpa jeda */}
    <motion.div aria-hidden style={{ x, y }} className="pointer-events-none fixed top-0 left-0 z-[71]">
      <motion.span
        animate={{ opacity: visible && mode !== 'label' ? 1 : 0, scale: down ? 0.6 : 1 }}
        transition={{ duration: 0.15 }}
        className="block size-1.5 -translate-x-1/2 -translate-y-1/2 rounded-full bg-gold shadow-[0_0_0_1.5px_rgb(7_42_33/0.35)]"
      />
    </motion.div>
    <motion.div
      aria-hidden
      style={{ x: sx, y: sy }}
      className="pointer-events-none fixed top-0 left-0 z-[70]"
    >
      <motion.div
        animate={{
          width: size,
          height: size,
          opacity: visible ? 1 : 0,
          scale: down ? 0.85 : 1,
          backgroundColor: mode === 'label' ? 'rgb(236 201 124 / 0.95)' : mode === 'link' ? 'rgb(217 164 65 / 0.14)' : 'rgb(217 164 65 / 0)',
          borderColor: mode === 'label' ? 'rgb(236 201 124 / 0)' : 'rgb(217 164 65 / 0.9)',
        }}
        transition={{ type: 'spring', stiffness: 400, damping: 30 }}
        className="flex -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border"
      >
        <AnimatePresence>
          {mode === 'label' && (
            <motion.span
              key={label}
              initial={{ opacity: 0, scale: 0.6 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.6 }}
              transition={{ duration: 0.18 }}
              className="text-[0.7rem] font-semibold tracking-[0.15em] text-forest uppercase"
            >
              {label}
            </motion.span>
          )}
        </AnimatePresence>
      </motion.div>
    </motion.div>
    </>
  )
}
