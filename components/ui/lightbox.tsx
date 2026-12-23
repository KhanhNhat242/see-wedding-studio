'use client'

import Image from 'next/image'
import { useCallback, useEffect, useRef } from 'react'
import { createPortal } from 'react-dom'
import { ArrowLeft, ArrowRight, Check, Close } from './icons'

export type LightboxPhoto = { src: string; alt: string }

type Props = {
  title: string
  photos: LightboxPhoto[]
  index: number
  onIndex: (i: number) => void
  onClose: () => void
  /** Bộ lọc (Micro-interactions) — vd. lọc album theo concept */
  filters?: { id: string; label: string }[]
  activeFilter?: string
  onFilter?: (id: string) => void
}

/** Popup xem ảnh lớn: phím ←/→/Esc, vuốt trên điện thoại, dải ảnh nhỏ trên desktop. */
export function Lightbox({ title, photos, index, onIndex, onClose, filters, activeFilter, onFilter }: Props) {
  const touchX = useRef<number | null>(null)
  const closeRef = useRef<HTMLButtonElement>(null)
  const count = photos.length
  const go = useCallback((step: number) => onIndex((index + step + count) % count), [index, count, onIndex])

  useEffect(() => {
    const prevFocus = document.activeElement as HTMLElement | null
    closeRef.current?.focus()
    const prevOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    return () => {
      document.body.style.overflow = prevOverflow
      prevFocus?.focus()
    }
  }, [])

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose()
      if (e.key === 'ArrowRight') go(1)
      if (e.key === 'ArrowLeft') go(-1)
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [go, onClose])

  const photo = photos[index]
  const navBtn =
    'grid size-12 place-items-center rounded-full border border-on-dark-soft text-paper transition-colors duration-200 hover:bg-paper hover:text-ink active:scale-95'

  return createPortal(
    <div
      role="dialog"
      aria-modal="true"
      aria-label={`${title} — ảnh ${index + 1} trên ${count}`}
      className="on-dark fixed inset-0 z-[60] flex flex-col bg-ink text-paper"
      onTouchStart={(e) => (touchX.current = e.touches[0].clientX)}
      onTouchEnd={(e) => {
        if (touchX.current === null) return
        const dx = e.changedTouches[0].clientX - touchX.current
        if (Math.abs(dx) > 50) go(dx < 0 ? 1 : -1)
        touchX.current = null
      }}
    >
      <div className="flex items-center justify-between gap-4 px-5 py-4 md:px-8">
        <p className="min-w-0 truncate font-serif text-[22px] md:text-[26px]">{title}</p>
        <div className="flex shrink-0 items-center gap-4">
          <span className="text-[13px] tracking-[0.16em] text-on-dark-soft tabular-nums">
            {String(index + 1).padStart(2, '0')} / {String(count).padStart(2, '0')}
          </span>
          <button ref={closeRef} type="button" onClick={onClose} aria-label="Đóng" className={navBtn}>
            <Close />
          </button>
        </div>
      </div>

      {filters && onFilter && (
        <div role="group" aria-label="Lọc theo concept" className="no-scrollbar flex gap-2 overflow-x-auto px-5 pb-3 md:justify-center md:px-8">
          {filters.map((f) => {
            const on = f.id === activeFilter
            return (
              <button
                key={f.id}
                type="button"
                aria-pressed={on}
                onClick={() => onFilter(f.id)}
                className={`inline-flex h-11 shrink-0 items-center gap-2 rounded-control border px-4 text-[14px] whitespace-nowrap transition-[background-color,color,border-color,transform] duration-200 active:scale-[0.97] ${
                  on ? 'border-paper bg-paper font-semibold text-ink' : 'border-on-dark-soft text-paper hover:border-paper'
                }`}
              >
                {on && <Check width={16} height={16} strokeWidth={2.2} />}
                {f.label}
              </button>
            )
          })}
        </div>
      )}

      <div className="relative min-h-0 flex-1 px-3 md:px-24">
        <div key={photo.src} className="lightbox-fade relative h-full w-full">
          <Image src={photo.src} alt={photo.alt} fill sizes="100vw" className="object-contain" />
        </div>
        {count > 1 && (
          <>
            <button
              type="button"
              onClick={() => go(-1)}
              aria-label="Ảnh trước"
              className={`${navBtn} absolute top-1/2 left-6 hidden -translate-y-1/2 md:grid`}
            >
              <ArrowLeft />
            </button>
            <button
              type="button"
              onClick={() => go(1)}
              aria-label="Ảnh sau"
              className={`${navBtn} absolute top-1/2 right-6 hidden -translate-y-1/2 md:grid`}
            >
              <ArrowRight />
            </button>
          </>
        )}
      </div>

      {count > 1 && (
        <div className="flex items-center justify-center gap-4 px-5 py-4 md:py-5">
          <button type="button" onClick={() => go(-1)} aria-label="Ảnh trước" className={`${navBtn} md:hidden`}>
            <ArrowLeft />
          </button>
          <div className="no-scrollbar hidden max-w-full gap-2 overflow-x-auto md:flex">
            {photos.map((p, i) => (
              <button
                key={p.src}
                type="button"
                onClick={() => onIndex(i)}
                aria-label={`Xem ảnh ${i + 1}`}
                aria-current={i === index}
                className={`relative h-16 w-11 shrink-0 overflow-hidden rounded-[2px] transition-opacity duration-200 ${
                  i === index ? 'opacity-100 ring-1 ring-paper' : 'opacity-40 hover:opacity-80'
                }`}
              >
                <Image src={p.src} alt="" fill sizes="44px" className="object-cover" />
              </button>
            ))}
          </div>
          <span className="text-sm text-on-dark-soft md:hidden">Vuốt để xem</span>
          <button type="button" onClick={() => go(1)} aria-label="Ảnh sau" className={`${navBtn} md:hidden`}>
            <ArrowRight />
          </button>
        </div>
      )}
    </div>,
    document.body,
  )
}
