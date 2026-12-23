import Image from 'next/image'
import type { CSSProperties, ReactNode } from 'react'
import { homeCopy } from '@/lib/site-config'
import { collections } from '@/lib/data/collections'
import { nb } from '@/lib/text'
import { textLinkInverse } from '@/components/ui/button-styles'
import { ArrowRight } from '@/components/ui/icons'

const conceptName = (id: string) => collections.find((c) => c.id === id)?.name ?? ''

/** Ảnh có viền trắng như ảnh in — không đổ bóng, nghiêng nhẹ. */
function Print({
  src,
  alt,
  aspect,
  sizes,
  position = '50% 30%',
  float,
  className = '',
}: {
  src: string
  alt: string
  aspect: string
  sizes: string
  position?: string
  /** Nhịp nổi bồng bềnh: thời lượng và độ lệch pha (giây, âm = bắt đầu giữa chu kỳ) */
  float: [dur: number, delay: number]
  className?: string
}) {
  return (
    <div
      className={`float-water rounded-media bg-paper p-1.5 sm:p-2 lg:p-2.5 ${className}`}
      style={{ '--float-dur': `${float[0]}s`, '--float-delay': `${float[1]}s` } as CSSProperties}
    >
      <div className={`relative overflow-hidden ${aspect}`}>
        <Image src={src} alt={alt} fill sizes={sizes} className="object-cover" style={{ objectPosition: position }} />
      </div>
    </div>
  )
}

/** Ghi chú viết tay kèm mũi tên nét bút chỉ vào ảnh. */
function Note({ children, arrow, className }: { children: ReactNode; arrow: ReactNode; className: string }) {
  return (
    <p className={`absolute z-20 flex items-end gap-1 font-hand text-[19px] leading-none text-paper sm:text-2xl lg:text-[27px] ${className}`}>
      {children}
      {arrow}
    </p>
  )
}

/**
 * Section 3 — Giới thiệu (nền đen): bố cục ghép ảnh theo mẫu sổ ảnh cưới.
 * Trái: tiêu đề + đoạn văn + ảnh nhỏ; phải: ảnh dọc lớn và ảnh ngang nghiêng chồng mép,
 * có ghi chú viết tay là tên concept thật trong lib/data/collections.ts.
 */
export function Intro() {
  const { intro } = homeCopy
  return (
    <section
      id="gioi-thieu"
      aria-labelledby="intro-title"
      className="on-dark overflow-hidden bg-ink py-16 text-paper md:py-24 lg:py-28"
    >
      <div className="container-page grid items-center gap-12 lg:grid-cols-12 lg:gap-8">
        <div data-reveal="up" className="lg:col-span-5">
          <h2
            id="intro-title"
            className="font-serif text-[clamp(2.5rem,1.4rem+3.4vw,5rem)] leading-[1.04] font-light tracking-normal"
          >
            {nb(intro.title)}
          </h2>
          <p className="mt-6 max-w-[520px] text-base leading-[1.8] text-on-dark-soft md:mt-8 md:text-lg">
            {nb(intro.body)}
          </p>

          <div className="mt-6 flex items-end gap-8 md:mt-8 lg:mt-14">
            <Print
              src="/images/bo-suu-tap/ao-dai-sen/ao-dai-sen-04.jpg"
              alt="Cặp đôi mặc áo dài xanh tựa vào nhau, cô dâu ôm bó sen trắng"
              aspect="aspect-square"
              sizes="180px"
              position="50% 22%"
              float={[6.5, -2]}
              className="hidden w-[168px] shrink-0 -rotate-6 lg:block"
            />
            <a href="#dich-vu" className={`${textLinkInverse} lg:mb-1`}>
              Xem các dịch vụ
              <ArrowRight width={16} height={16} className="transition-transform duration-200 group-hover:translate-x-1" />
            </a>
          </div>
        </div>

        <div data-reveal="up" className="relative aspect-[1/1.08] sm:aspect-[7/6] lg:col-span-7">
          <Print
            src="/images/bo-suu-tap/trang-tinh-khoi/trang-tinh-khoi-06.jpg"
            alt="Cô dâu váy trắng tựa vào vai chú rể vest trắng, nền studio sáng"
            aspect="aspect-[3/4]"
            sizes="(min-width: 1024px) 30vw, 60vw"
            position="50% 25%"
            float={[8, 0]}
            className="absolute top-0 right-0 w-[60%] rotate-[1.5deg] sm:w-[54%]"
          />
          <Print
            src="/images/bo-suu-tap/do-ruou-vang/do-ruou-vang-03.jpg"
            alt="Chú rể nâng cằm cô dâu, hai người nhìn nhau trên nền đỏ rượu vang"
            aspect="aspect-[4/3]"
            sizes="(min-width: 1024px) 28vw, 56vw"
            position="50% 22%"
            float={[7, -4.5]}
            className="absolute bottom-[3%] left-0 z-10 w-[58%] -rotate-[4deg] sm:left-[4%] sm:w-[50%]"
          />

          <Note
            className="top-[2%] left-[2%] sm:top-[6%] sm:left-[14%]"
            arrow={
              <svg aria-hidden viewBox="0 0 64 40" className="mb-[-0.4em] w-10 sm:w-14" fill="none">
                <path d="M2 8c18-6 38-2 54 22" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" />
                <path d="M47 27l9 4 1-10" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            }
          >
            {conceptName('trang-tinh-khoi')}
          </Note>

          <Note
            className="top-[42%] left-0 flex-col items-start sm:top-[40%] sm:left-[2%]"
            arrow={
              <svg aria-hidden viewBox="0 0 48 44" className="ml-6 w-8 sm:ml-10 sm:w-11" fill="none">
                <path d="M6 4c-4 16 6 30 34 34" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" />
                <path d="M31 31l9 7-9 4" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            }
          >
            {conceptName('do-ruou-vang')}
          </Note>
        </div>
      </div>
    </section>
  )
}
