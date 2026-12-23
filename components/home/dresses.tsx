'use client'

import Image from 'next/image'
import { useState } from 'react'
import { dresses, type Dress } from '@/lib/data/dresses'
import { homeCopy } from '@/lib/site-config'
import { nb } from '@/lib/text'
import { SectionHeading } from '@/components/ui/section-heading'
import { Lightbox } from '@/components/ui/lightbox'
import { textLink } from '@/components/ui/button-styles'
import { ArrowRight } from '@/components/ui/icons'
import { BookingButton } from '@/components/booking/booking-button'

/** Section 6 — Trích đoạn Kho váy cưới (FR-03). */
export function Dresses() {
  const { dresses: copy } = homeCopy
  const [open, setOpen] = useState<{ dress: Dress; index: number } | null>(null)

  return (
    <section id="kho-vay-cuoi" aria-labelledby="dresses-title" className="border-t border-line bg-paper py-16 md:py-24">
      <div className="container-page">
        <SectionHeading id="dresses-title" title={copy.title} note={copy.note} />
      </div>

      {/* < xl: trượt ngang (tràn mép), xl: lưới 5 cột */}
      <ul
        className="no-scrollbar flex snap-x snap-mandatory gap-4 overflow-x-auto scroll-px-(--gutter) px-(--gutter) md:gap-7 xl:mx-auto xl:grid xl:max-w-(--container) xl:grid-cols-5 xl:gap-7 xl:overflow-visible xl:px-(--pad) 2xl:gap-8"
        aria-label="Danh sách mẫu váy"
      >
        {dresses.map((d, i) => (
          <li
            key={d.code}
            data-reveal="up"
            style={{ '--reveal-delay': `${i * 90}ms` } as React.CSSProperties}
            className="w-[72vw] max-w-[340px] shrink-0 snap-start md:w-[38vw] lg:w-[28vw] xl:w-auto xl:max-w-none"
          >
            <article className="group/card flex h-full flex-col">
              <button
                type="button"
                onClick={() => setOpen({ dress: d, index: 0 })}
                aria-label={`Xem ảnh mẫu ${d.code} — ${d.name}`}
                className="relative block aspect-[2/3] w-full overflow-hidden rounded-media bg-line"
              >
                <Image
                  src={d.images[0]}
                  alt={`${d.type} mẫu ${d.code} — ${d.name}`}
                  fill
                  sizes="(min-width: 1280px) 19vw, (min-width: 1024px) 28vw, (min-width: 768px) 38vw, 72vw"
                  className="object-cover object-top transition-opacity duration-300 group-hover/card:opacity-0"
                />
                <Image
                  src={d.images[1]}
                  alt=""
                  fill
                  sizes="(min-width: 1280px) 19vw, (min-width: 1024px) 28vw, (min-width: 768px) 38vw, 72vw"
                  className="object-cover object-top opacity-0 transition-opacity duration-300 group-hover/card:opacity-100"
                />
              </button>

              <div className="mt-4 flex flex-1 flex-col md:mt-5">
                <p className="text-sm text-ink-mute">
                  <span className="font-medium text-ink tabular-nums">{d.code}</span> · {d.type}
                </p>
                <h3 className="mt-1 font-serif text-[22px] leading-[1.15] font-normal text-ink md:text-[24px]">
                  {nb(d.name)}
                </h3>
                <BookingButton
                  prefill={{ services: ['thue-vay'], interest: `Mẫu ${d.code} — ${d.name}` }}
                  aria-label={`Hỏi thuê mẫu ${d.code}`}
                  className={`${textLink} mt-2 self-start`}
                >
                  Hỏi thuê mẫu này
                  <ArrowRight width={16} height={16} className="transition-transform duration-200 group-hover:translate-x-1" />
                </BookingButton>
              </div>
            </article>
          </li>
        ))}
      </ul>

      <p className="container-page mt-4 text-sm text-ink-mute xl:hidden">Vuốt ngang để xem thêm mẫu →</p>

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
