'use client'

import { useEffect } from 'react'

/** Số lớp đang khoá (menu, lightbox…) — chỉ mở khoá khi lớp cuối cùng đóng */
let locks = 0

/**
 * Khoá cuộn trang khi `active` (menu mobile, lightbox…).
 * Khoá trên <html>, không phải <body>: globals.css đặt `overflow-x: clip` cho cả html lẫn body nên
 * overflow của body không còn truyền lên khung trang — `body { overflow: hidden }` sẽ không chặn được cuộn.
 * Bù bề rộng thanh cuộn (desktop) để trang không bị giật ngang khi khoá.
 */
export function useScrollLock(active: boolean) {
  useEffect(() => {
    if (!active) return
    const root = document.documentElement
    if (locks++ === 0) {
      const gap = window.innerWidth - root.clientWidth
      root.style.overflow = 'hidden'
      root.style.overscrollBehavior = 'none'
      if (gap > 0) root.style.paddingRight = `${gap}px`
    }
    return () => {
      if (--locks === 0) {
        root.style.overflow = ''
        root.style.overscrollBehavior = ''
        root.style.paddingRight = ''
      }
    }
  }, [active])
}
