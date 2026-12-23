'use client'

import Image from 'next/image'
import { useMemo, useState } from 'react'
import { collections, type Collection } from '@/lib/data/collections'
import { homeCopy } from '@/lib/site-config'
import { SectionHeading } from '@/components/ui/section-heading'
import { Lightbox } from '@/components/ui/lightbox'
import { btn } from '@/components/ui/button-styles'

type Open = { title: string; photos: Collection['photos']; index: number; filter?: string } | null

const ALL = 'tat-ca'

function Tile({
  c,
  aspect = '',
  grow = false,
  delay = 0,
  onOpen,
}: {
  c: Collection
  /** Tỉ lệ ảnh cố định; bỏ trống khi grow */
  aspect?: string
  /** Ô ảnh co giãn lấp phần còn lại của cột — giữ 3 cột so le luôn bằng chân */
  grow?: boolean
  delay?: number
  onOpen: () => void
}) {
  return (
    <figure
      data-reveal="up"
      style={{ '--reveal-delay': `${delay}ms` } as React.CSSProperties}
      className={grow ? 'flex min-h-[240px] flex-1 flex-col' : undefined}
    >
      <button
        type="button"
        onClick={onOpen}
        aria-label={`Xem concept ${c.name} (${c.photos.length} ảnh)`}
        className={`group relative block w-full overflow-hidden rounded-media bg-line ${grow ? 'flex-1' : aspect}`}
      >
        <span className="reveal-zoom absolute inset-0 block">
          <Image
            src={c.photos[c.cover].src}
            alt={c.photos[c.cover].alt}
            fill
            sizes="(min-width: 768px) 32vw, 50vw"
            className="object-cover object-[50%_25%] transition-transform duration-300 ease-out group-hover:scale-[1.03]"
          />
        </span>
      </button>
      <figcaption className="mt-3 flex flex-col gap-0.5 md:mt-4 md:flex-row md:items-baseline md:justify-between md:gap-3">
        <span className="font-serif text-[20px] leading-tight text-ink md:text-[26px]">{c.name.replace(/ /g, '\u00A0')}</span>
        <span className="shrink-0 text-sm text-ink-mute">{c.photos.length} ảnh</span>
      </figcaption>
    </figure>
  )
}

/** Section 5 — Trích đoạn Bộ sưu tập concept (FR-02): lưới so le kiểu tạp chí + lightbox. */
export function Collections() {
  const { collections: copy } = homeCopy
  const [open, setOpen] = useState<Open>(null)
  const all = useMemo(() => collections.flatMap((c) => c.photos), [])
  const [c0, c1, c2, c3, c4] = collections

  const openC = (c: Collection) => () => setOpen({ title: c.name, photos: c.photos, index: 0 })
  const openAll = () => setOpen({ title: 'Toàn bộ album', photos: all, index: 0, filter: ALL })
  const filters = [{ id: ALL, label: 'Tất cả' }, ...collections.map((c) => ({ id: c.id, label: c.name }))]
  const applyFilter = (id: string) => {
    const c = collections.find((x) => x.id === id)
    setOpen({ title: c ? c.name : 'Toàn bộ album', photos: c ? c.photos : all, index: 0, filter: id })
  }

  const album = (
    <button type="button" onClick={openAll} className={`${btn.outline} w-full px-4 md:w-auto md:self-start md:px-7`}>
      Xem toàn bộ album
    </button>
  )

  return (
    <section id="bo-suu-tap" aria-labelledby="collections-title" className="border-t border-line bg-mist py-16 md:py-24">
      <div className="container-page">
        <SectionHeading
          id="collections-title"
          title={copy.title}
          note={copy.note}
        />

        {/* Desktop / tablet: 3 cột so le */}
        <div className="hidden gap-7 md:flex xl:gap-8">
          <div className="flex min-w-0 flex-1 flex-col gap-7 xl:gap-8">
            <Tile c={c0} aspect="aspect-[4/5]" onOpen={openC(c0)} />
            <Tile c={c3} aspect="aspect-[3/4]" onOpen={openC(c3)} />
          </div>
          <div className="flex min-w-0 flex-1 flex-col gap-7 pt-[clamp(4rem,9vw,10rem)] xl:gap-8">
            <Tile c={c1} grow delay={120} onOpen={openC(c1)} />
            {album}
          </div>
          <div className="flex min-w-0 flex-1 flex-col gap-7 xl:gap-8">
            <Tile c={c2} aspect="aspect-[3/4]" delay={240} onOpen={openC(c2)} />
            <Tile c={c4} aspect="aspect-[4/5]" delay={240} onOpen={openC(c4)} />
          </div>
        </div>

        {/* Mobile: 2 cột so le */}
        <div className="flex gap-4 md:hidden">
          <div className="flex min-w-0 flex-1 flex-col gap-6">
            <Tile c={c0} aspect="aspect-[3/4]" onOpen={openC(c0)} />
            <Tile c={c2} aspect="aspect-[4/5]" onOpen={openC(c2)} />
            <Tile c={c4} aspect="aspect-[3/4]" onOpen={openC(c4)} />
          </div>
          <div className="flex min-w-0 flex-1 flex-col gap-6 pt-14">
            <Tile c={c1} aspect="aspect-[2/3]" delay={120} onOpen={openC(c1)} />
            <Tile c={c3} grow delay={120} onOpen={openC(c3)} />
          </div>
        </div>
        <div className="mt-8 md:hidden">{album}</div>
      </div>

      {open && (
        <Lightbox
          title={open.title}
          photos={open.photos}
          index={open.index}
          onIndex={(i) => setOpen((o) => (o ? { ...o, index: i } : o))}
          onClose={() => setOpen(null)}
          filters={open.filter ? filters : undefined}
          activeFilter={open.filter}
          onFilter={applyFilter}
        />
      )}
    </section>
  )
}
