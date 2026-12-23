'use client'

import { useEffect, useRef, type ReactNode } from 'react'

/**
 * Ảnh hero dịch nhẹ ngược hướng con trỏ (cảm giác chiều sâu). Chỉ lớp ảnh bên trong di chuyển —
 * khung (mask hoa lá + viền) đứng yên; ảnh phóng 1.06 trong CSS (.hero-parallax) nên không lộ mép.
 * Chỉ bật với chuột/trackpad (hover + pointer fine) và khi không bật giảm chuyển động.
 */
export function HeroParallax({ children }: { children: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const el = ref.current
    const section = el?.closest('section')
    if (!el || !section) return
    const mq = window.matchMedia('(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)')
    if (!mq.matches) return

    let raf = 0
    let x = 0
    let y = 0
    const apply = () => {
      raf = 0
      el.style.setProperty('--mx', x.toFixed(3))
      el.style.setProperty('--my', y.toFixed(3))
    }
    const onMove = (e: PointerEvent) => {
      const r = section.getBoundingClientRect()
      const inside = e.clientY >= r.top && e.clientY <= r.bottom
      // -1 → 1 theo vị trí con trỏ trong hero; ra ngoài hero thì ảnh trôi về giữa
      x = inside ? Math.max(-1, Math.min(1, ((e.clientX - r.left) / r.width) * 2 - 1)) : 0
      y = inside ? Math.max(-1, Math.min(1, ((e.clientY - r.top) / r.height) * 2 - 1)) : 0
      if (!raf) raf = requestAnimationFrame(apply)
    }
    const onLeave = () => {
      x = 0
      y = 0
      if (!raf) raf = requestAnimationFrame(apply)
    }

    window.addEventListener('pointermove', onMove, { passive: true })
    document.documentElement.addEventListener('pointerleave', onLeave)
    return () => {
      cancelAnimationFrame(raf)
      window.removeEventListener('pointermove', onMove)
      document.documentElement.removeEventListener('pointerleave', onLeave)
    }
  }, [])

  return (
    <div ref={ref} className="hero-parallax absolute inset-0">
      {children}
    </div>
  )
}
