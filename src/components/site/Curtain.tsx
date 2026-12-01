import { useEffect, useState, type ReactNode } from 'react'
import { createPortal } from 'react-dom'
import { motion, useReducedMotion } from 'motion/react'

const ease = [0.16, 1, 0.3, 1] as const
const curtainEase = [0.76, 0, 0.24, 1] as const

/** Lama tirai sampai benar-benar terangkat (detik); isi halaman menunda animasinya sebesar ini. */
export const CURTAIN_DELAY = 1.05

// tirai hanya diputar sekali per kunjungan, di halaman pertama yang dibuka
let played = false

/** `true` jika halaman ini yang pertama dibuka dan tirai akan diputar. */
export function useFirstVisit() {
  const reduce = useReducedMotion()
  const [first] = useState(() => !played && !reduce)
  useEffect(() => {
    played = true
  }, [])
  return first
}

/** Layar hijau dengan isi (logo) yang kemudian terangkat ke atas. */
export function Curtain({ show, children }: { show: boolean; children: ReactNode }) {
  const [visible, setVisible] = useState(show)
  if (!visible) return null
  return createPortal(
    <motion.div
      aria-hidden
      initial={{ y: 0 }}
      animate={{ y: '-100%' }}
      transition={{ duration: 0.9, ease: curtainEase, delay: 0.75 }}
      onAnimationComplete={() => setVisible(false)}
      className="fixed inset-0 z-[60] flex items-center justify-center bg-forest text-marble"
    >
      <motion.div
        initial={{ opacity: 0, scale: 0.85, y: 10 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        transition={{ duration: 0.6, ease }}
        className="flex flex-col items-center"
      >
        {children}
      </motion.div>
      <span className="absolute inset-x-0 bottom-0 h-px bg-gold/60" />
    </motion.div>,
    document.body,
  )
}
