'use client'

import { useEffect, useState } from 'react'
import { site } from '@/lib/site-config'
import { Phone, ZaloBadge } from '@/components/ui/icons'

/**
 * FR-06 — cụm nút Gọi + Zalo cố định góc dưới trên mobile/tablet.
 * Chỉ hiện khi đã cuộn qua Hero để không che 2 nút CTA của Hero.
 */
export function FloatingContact() {
  const [show, setShow] = useState(false)

  useEffect(() => {
    const onScroll = () => setShow(window.scrollY > window.innerHeight * 0.6)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const cls =
    'grid size-13 place-items-center rounded-full border-2 border-paper bg-ink text-paper outline-1 outline-ink transition-transform duration-200 active:scale-95'
  return (
    <div
      className={`fixed right-4 bottom-[max(1rem,env(safe-area-inset-bottom))] z-30 flex flex-col gap-3 transition-all duration-500 lg:hidden ${
        show ? 'translate-y-0 opacity-100' : 'pointer-events-none translate-y-4 opacity-0'
      }`}
    >
      <a
        href={site.links.zalo}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Nhắn Zalo"
        tabIndex={show ? 0 : -1}
        className={cls}
      >
        <ZaloBadge className="text-[12px]" />
      </a>
      <a href={site.links.tel} aria-label={`Gọi ${site.phoneDisplay}`} tabIndex={show ? 0 : -1} className={cls}>
        <Phone width={22} height={22} />
      </a>
    </div>
  )
}
