'use client'

import Image from 'next/image'
import { useState } from 'react'
import { dresses, type Dress } from '@/lib/data/dresses'
import { homeCopy } from '@/lib/site-config'
import { nb } from '@/lib/text'
import { Lightbox } from '@/components/ui/lightbox'
import { textLink } from '@/components/ui/button-styles'
import { ArrowRight } from '@/components/ui/icons'
import { BookingButton } from '@/components/booking/booking-button'

/**
 * Bố cục từng ảnh in trên desktop (lg+): bề rộng, lệch dọc, lớp chồng; độ nghiêng; tỉ lệ ảnh;
 * ghi chú nằm trên hay dưới ảnh. Class viết sẵn đầy đủ để Tailwind quét được.
 */
const PRINTS = [
  { box: 'lg:w-[16%] lg:translate-y-[14%] lg:z-30', tilt: '-rotate-6', aspect: 'aspect-[4/5]', above: false, note: 'lg:-left-[24%] lg:right-[10%]' },
  { box: 'lg:w-[24%] lg:-ml-[2%] lg:z-10', tilt: '-rotate-2', aspect: 'aspect-[3/4]', above: true, note: 'lg:inset-x-0' },
  { box: 'lg:w-[19%] lg:-ml-[2%] lg:translate-y-[4%] lg:z-30', tilt: 'rotate-3', aspect: 'aspect-[4/5]', above: false, note: 'lg:left-[8%] lg:-right-[10%]' },
  { box: 'lg:w-[22%] lg:-ml-[1%] lg:z-20', tilt: '-rotate-2', aspect: 'aspect-[3/4]', above: true, note: 'lg:inset-x-0' },
  { box: 'lg:w-[17%] lg:-ml-[3%] lg:translate-y-[12%] lg:z-30', tilt: 'rotate-6', aspect: 'aspect-[4/5]', above: false, note: 'lg:left-0 lg:-right-[12%]' },
] as const

/** Mũi tên nét bút: hướng xuống (ghi chú trên ảnh) hoặc hướng lên (ghi chú dưới ảnh) — chỉ desktop */
function PenArrow({ up }: { up: boolean }) {
  return (
    <svg
      aria-hidden
      viewBox="0 0 40 44"
      fill="none"
      className={`hidden w-7 shrink-0 text-ink lg:block ${up ? '-scale-y-100' : ''}`}
    >
      <path d="M8 4c16 3 22 15 20 34" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" />
      <path d="M21 31l7 8 6-9" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}

/**
 * Section 6 — Trích đoạn Kho váy cưới (FR-03), bố cục sổ ảnh theo ảnh mẫu người dùng gửi:
 * tiêu đề + đoạn ngắn căn giữa → dải 5 ảnh in viền trắng chồng mép, mỗi ảnh nghiêng một kiểu,
 * ghi chú viết tay là tên mẫu thật + mã + liên kết "Hỏi thuê" riêng. Bấm ảnh → xem trọn bộ (lightbox).
 * < lg: dải ảnh trượt ngang, ghi chú nằm dưới ảnh.
 */
export function Dresses() {
  const { dresses: copy } = homeCopy
  const [open, setOpen] = useState<{ dress: Dress; index: number } | null>(null)

  return (
    <section
      id="kho-vay-cuoi"
      aria-labelledby="dresses-title"
      className="overflow-hidden border-t border-line bg-mist py-16 md:py-24"
    >
      <div data-reveal="up" className="container-page mx-auto max-w-[760px] text-center">
        <h2
          id="dresses-title"
          className="font-serif text-[clamp(2.5rem,1.4rem+3.4vw,5.25rem)] leading-[1.04] font-light tracking-normal text-ink"
        >
          {nb(copy.title)}
        </h2>
      </div>

      <ul
        data-reveal="up"
        aria-label="Danh sách mẫu váy"
        className="no-scrollbar mt-6 flex snap-x snap-mandatory gap-6 overflow-x-auto scroll-px-(--gutter) px-(--gutter) py-8 md:gap-8 lg:mx-auto lg:max-w-(--container) lg:snap-none lg:items-start lg:justify-center lg:gap-0 lg:overflow-visible lg:px-(--pad) lg:pt-40 lg:pb-40"
      >
        {dresses.map((d, i) => {
          const p = PRINTS[i % PRINTS.length]
          return (
            <li
              key={d.code}
              className={`group/print relative w-[62vw] max-w-[280px] shrink-0 snap-center focus-within:z-40 hover:z-40 lg:max-w-none ${p.box}`}
            >
              <button
                type="button"
                onClick={() => setOpen({ dress: d, index: 0 })}
                aria-label={`Xem ảnh mẫu ${d.code} — ${d.name}`}
                className={`block w-full rounded-media bg-paper p-1.5 transition-[rotate,scale] duration-300 ease-out group-hover/print:scale-[1.04] group-hover/print:rotate-0 sm:p-2 lg:p-2.5 ${p.tilt}`}
              >
                <span className={`relative block overflow-hidden bg-line ${p.aspect}`}>
                  <Image
                    src={d.images[0]}
                    alt={`${d.type} mẫu ${d.code} — ${d.name}`}
                    fill
                    sizes="(min-width: 1024px) 22vw, 62vw"
                    className="object-cover object-top"
                  />
                </span>
              </button>

              {/* Ghi chú viết tay: < lg dưới ảnh; lg+ trên/dưới ảnh, mũi tên luôn quay về phía ảnh */}
              <div
                className={`mt-5 flex flex-col items-center text-center lg:absolute lg:mt-0 ${p.note} ${
                  p.above ? 'lg:bottom-full lg:mb-2' : 'lg:top-full lg:mt-2 lg:flex-col-reverse'
                }`}
              >
                <div className="flex flex-col items-center">
                  <p className="font-hand text-[22px] leading-[1.15] text-ink lg:text-[22px] xl:text-[25px]">{nb(d.name)}</p>
                  <p className="mt-1 text-sm text-ink-mute">
                    <span className="font-medium text-ink tabular-nums">{d.code}</span> · {d.type}
                  </p>
                  <BookingButton
                    prefill={{ services: ['thue-vay'], interest: `Mẫu ${d.code} — ${d.name}` }}
                    aria-label={`Hỏi thuê mẫu ${d.code}`}
                    className={textLink}
                  >
                    Hỏi thuê
                    <ArrowRight
                      width={16}
                      height={16}
                      className="transition-transform duration-200 group-hover:translate-x-1"
                    />
                  </BookingButton>
                </div>
                <PenArrow up={!p.above} />
              </div>
            </li>
          )
        })}
      </ul>

      <p className="container-page text-sm text-ink-mute lg:hidden">Vuốt ngang để xem thêm mẫu →</p>

      {open && (
        <Lightbox
          title={`${open.dress.code} — ${open.dress.name}`}
          photos={open.dress.images.map((src, i) => ({
            src,
            alt: `${open.dress.type} mẫu ${open.dress.code}, ảnh ${i + 1}`,
          }))}
          index={open.index}
          onIndex={(i) => setOpen((o) => (o ? { ...o, index: i } : o))}
          onClose={() => setOpen(null)}
        />
      )}
    </section>
  )
}
