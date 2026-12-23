'use client'

import Image from 'next/image'
import { useMemo, useRef, useState, type CSSProperties, type KeyboardEvent } from 'react'
import { collections, type Collection } from '@/lib/data/collections'
import { homeCopy } from '@/lib/site-config'
import { nb } from '@/lib/text'
import { Lightbox } from '@/components/ui/lightbox'
import { btn } from '@/components/ui/button-styles'

type Open = { title: string; photos: Collection['photos']; index: number; filter: string } | null

const ALL = 'tat-ca'

/** Vị trí một ô: [cột, hàng bắt đầu, số hàng chiếm] — 1 hàng = 1/10 bề rộng cột */
type Cell = readonly [col: number, row: number, span: number]
type Mosaic = { cols: number; cells: readonly Cell[] }

/**
 * Cụm ảnh dạng CỘT SO LE (theo ảnh mẫu người dùng gửi): mỗi cột bắt đầu ở một độ cao khác nhau,
 * cột giữa xếp 2 ảnh. Ô đầu (ảnh đầu của `mosaic`) là ô lớn nhất. Bố cục riêng theo số ảnh
 * để concept ít ảnh vẫn liền khối. `md`: desktop/tablet, `sm`: mobile 2 cột.
 */
const MOSAICS: Record<number, { md: Mosaic; sm: Mosaic }> = {
  6: {
    md: { cols: 4, cells: [[3, 1, 15], [2, 5, 12], [4, 6, 13], [1, 9, 12], [2, 18, 9], [3, 17, 10]] },
    sm: { cols: 2, cells: [[1, 1, 15], [2, 6, 12], [2, 29, 13], [1, 17, 12], [2, 19, 9], [1, 30, 10]] },
  },
  5: {
    md: { cols: 4, cells: [[3, 1, 15], [2, 5, 12], [4, 6, 13], [1, 9, 12], [2, 18, 9]] },
    sm: { cols: 2, cells: [[1, 1, 15], [2, 6, 12], [2, 19, 13], [1, 17, 12], [1, 30, 9]] },
  },
  4: {
    md: { cols: 4, cells: [[3, 1, 15], [2, 5, 12], [4, 6, 13], [1, 9, 12]] },
    sm: { cols: 2, cells: [[1, 1, 15], [2, 6, 12], [2, 19, 13], [1, 17, 12]] },
  },
  3: {
    md: { cols: 3, cells: [[2, 1, 15], [1, 5, 13], [3, 7, 13]] },
    sm: { cols: 2, cells: [[1, 1, 15], [2, 6, 12], [1, 17, 13]] },
  },
}
const MAX_TILES = 6

/** Số "đơn vị" trên bề ngang: mỗi cột 10, mỗi khe 1 → khe = cao 1 hàng */
const units = (cols: number) => cols * 10 + (cols - 1)

/**
 * Section 5 — Bộ sưu tập concept (FR-02): thanh tab theo concept → cụm ảnh cột so le
 * (theo ảnh mẫu người dùng gửi). Bấm ảnh → lightbox đúng ảnh đó, có bộ lọc concept.
 */
export function Collections() {
  const { collections: copy } = homeCopy
  const [active, setActive] = useState(0)
  const [open, setOpen] = useState<Open>(null)
  const tabs = useRef<(HTMLButtonElement | null)[]>([])
  const bar = useRef<HTMLDivElement>(null)
  const panel = useRef<HTMLDivElement>(null)

  /** Đổi concept; nếu đang cuộn giữa cụm ảnh (thanh tab đang bám) → đưa đầu cụm mới về ngay dưới thanh tab */
  const select = (i: number) => {
    setActive(i)
    const b = bar.current?.getBoundingClientRect()
    const p = panel.current?.getBoundingClientRect()
    if (!b || !p || p.top >= b.bottom) return
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    window.scrollTo({ top: window.scrollY + p.top - b.bottom - 24, behavior: reduce ? 'auto' : 'smooth' })
  }
  const all = useMemo(() => collections.flatMap((c) => c.photos), [])
  const c = collections[active]
  const tiles = c.mosaic.slice(0, MAX_TILES)
  const layout = MOSAICS[Math.max(3, tiles.length)]

  const filters = [{ id: ALL, label: 'Tất cả' }, ...collections.map((x) => ({ id: x.id, label: x.name }))]
  const openConcept = (x: Collection, index = 0) => setOpen({ title: x.name, photos: x.photos, index, filter: x.id })
  const applyFilter = (id: string) => {
    const x = collections.find((y) => y.id === id)
    setOpen({ title: x ? x.name : 'Toàn bộ album', photos: x ? x.photos : all, index: 0, filter: id })
  }

  // Tab theo mẫu WAI-ARIA: ←/→ chuyển tab, Home/End về đầu/cuối
  const onTabKey = (e: KeyboardEvent) => {
    const n = collections.length
    const next =
      e.key === 'ArrowRight' ? (active + 1) % n
      : e.key === 'ArrowLeft' ? (active - 1 + n) % n
      : e.key === 'Home' ? 0
      : e.key === 'End' ? n - 1
      : null
    if (next === null) return
    e.preventDefault()
    select(next)
    tabs.current[next]?.focus()
  }

  return (
    <section id="bo-suu-tap" aria-labelledby="collections-title" className="border-t border-line bg-paper py-16 md:py-24">
      <div className="container-page">
        <div data-reveal="up" className="mx-auto max-w-[760px] text-center">
          <h2
            id="collections-title"
            className="font-serif text-[clamp(2.5rem,1.4rem+3.4vw,5.25rem)] leading-[1.04] font-light tracking-normal text-ink"
          >
            {nb(copy.title)}
          </h2>
        </div>

        {/* THANH TAB — bám dưới header khi cuộn trong section (sticky, hết section thì trôi theo);
            trượt ngang trên mobile; tab đang chọn: chữ đậm + gạch chân (không chỉ đổi màu) */}
        <div
          ref={bar}
          className="no-scrollbar sticky top-(--header-h) z-30 -mx-(--gutter) mt-7 overflow-x-auto bg-paper/95 px-(--gutter) pt-3 backdrop-blur-sm md:mt-9"
        >
          <div
            role="tablist"
            aria-label="Chọn concept"
            onKeyDown={onTabKey}
            className="mx-auto flex w-max gap-1 border-b border-line md:gap-3"
          >
            {collections.map((x, i) => {
              const selected = i === active
              return (
                <button
                  key={x.id}
                  ref={(el) => {
                    tabs.current[i] = el
                  }}
                  type="button"
                  role="tab"
                  id={`tab-${x.id}`}
                  aria-selected={selected}
                  aria-controls="concept-panel"
                  tabIndex={selected ? 0 : -1}
                  onClick={() => select(i)}
                  className={`relative min-h-11 px-3 pb-3 text-[15px] whitespace-nowrap transition-colors duration-200 md:px-4 md:text-base ${
                    selected ? 'font-semibold text-ink' : 'text-ink-mute hover:text-ink'
                  }`}
                >
                  {x.name}
                  <span
                    aria-hidden
                    className={`absolute inset-x-3 -bottom-px h-0.5 bg-ink transition-transform duration-300 md:inset-x-4 ${
                      selected ? 'scale-x-100' : 'scale-x-0'
                    }`}
                  />
                </button>
              )
            })}
          </div>
        </div>

        {/* CỤM ẢNH — đổi concept thì cụm hiện dần lại (key) */}
        <div
          ref={panel}
          id="concept-panel"
          role="tabpanel"
          aria-labelledby={`tab-${c.id}`}
          className="mx-auto mt-10 max-w-[880px] md:mt-14"
        >
          <div className="@container">
            <ul
              key={c.id}
              style={
                {
                  '--sm-cols': layout.sm.cols,
                  '--sm-u': units(layout.sm.cols),
                  '--md-cols': layout.md.cols,
                  '--md-u': units(layout.md.cols),
                } as CSSProperties
              }
              className="mosaic-in grid grid-cols-[repeat(var(--sm-cols),minmax(0,1fr))] [grid-auto-rows:calc(100cqw/var(--sm-u))] gap-x-[calc(100cqw/var(--sm-u))] md:grid-cols-[repeat(var(--md-cols),minmax(0,1fr))] md:[grid-auto-rows:calc(100cqw/var(--md-u))] md:gap-x-[calc(100cqw/var(--md-u))]"
            >
              {tiles.map((photoIndex, i) => {
                const photo = c.photos[photoIndex]
                const [mc, mr, ms] = layout.md.cells[i]
                const [sc, sr, ss] = layout.sm.cells[i]
                return (
                  <li
                    key={photo.src}
                    style={
                      {
                        '--sm-area': `${sr} / ${sc} / span ${ss} / span 1`,
                        '--md-area': `${mr} / ${mc} / span ${ms} / span 1`,
                      } as CSSProperties
                    }
                    className="relative [grid-area:var(--sm-area)] md:[grid-area:var(--md-area)]"
                  >
                    <button
                      type="button"
                      onClick={() => openConcept(c, photoIndex)}
                      aria-label={`Xem ảnh lớn: ${photo.alt}`}
                      className="group absolute inset-0 overflow-hidden rounded-media bg-line"
                    >
                      <Image
                        src={photo.src}
                        alt={photo.alt}
                        fill
                        sizes="(min-width: 768px) 210px, 50vw"
                        className="object-cover object-[50%_25%] transition-transform duration-300 ease-out group-hover:scale-[1.04]"
                      />
                    </button>
                  </li>
                )
              })}
            </ul>
          </div>

          <div className="mt-8 flex flex-col items-center gap-2 text-center md:mt-10">
            <button type="button" onClick={() => openConcept(c)} className={btn.outline}>
              Xem trọn bộ {c.photos.length} ảnh
            </button>
          </div>
        </div>
      </div>

      {open && (
        <Lightbox
          title={open.title}
          photos={open.photos}
          index={open.index}
          onIndex={(i) => setOpen((o) => (o ? { ...o, index: i } : o))}
          onClose={() => setOpen(null)}
          filters={filters}
          activeFilter={open.filter}
          onFilter={applyFilter}
        />
      )}
    </section>
  )
}
