import Image from 'next/image'
import { homeCopy } from '@/lib/site-config'
import { nb } from '@/lib/text'
import { btn } from '@/components/ui/button-styles'
import { BookingButton } from '@/components/booking/booking-button'

const d = (ms: number) => ({ '--d': `${ms}ms` }) as React.CSSProperties

const MAIN = '/images/hero/ao-dai-sen-01.jpg'

/**
 * Section 2 — Hero (Hero-Centric): vừa đúng 1 màn hình (100svh trừ header).
 * Một ảnh lớn + một câu + hai hành động. Cố ý không dùng ảnh phụ chồng mép,
 * chữ nghiêng nhấn, nhãn đánh số hay chỉ báo "cuộn xuống" — để ảnh của khách tự nói.
 */
export function Hero() {
  const { hero } = homeCopy
  return (
    <section
      id="trang-chu"
      aria-labelledby="hero-title"
      className="relative flex h-[calc(100svh-var(--header-h))] min-h-[560px] flex-col bg-paper lg:grid lg:min-h-[600px] lg:grid-cols-[calc(var(--gutter)+clamp(440px,37vw,800px))_minmax(0,1fr)]"
    >
      {/* ẢNH — mobile ở trên (co giãn lấp đầy), desktop cột phải tràn sát mép */}
      <figure className="relative m-0 min-h-[200px] flex-1 overflow-hidden lg:order-2 lg:h-full">
        <div className="hero-image absolute inset-0" style={d(150)}>
          <Image
            src={MAIN}
            alt="Cặp đôi mặc áo dài cưới xanh nhạt bên hoa sen trắng"
            fill
            preload
            sizes="(min-width: 1024px) 62vw, 100vw"
            className="object-cover object-[50%_22%] lg:object-[50%_30%]"
          />
        </div>
        <figcaption
          className="hero-rise absolute right-0 bottom-0 bg-paper px-4 py-2.5 text-sm text-ink-soft md:px-5 md:py-3"
          style={d(900)}
        >
          Concept <span className="text-ink">Áo dài &amp; hoa sen</span>
        </figcaption>
      </figure>

      {/* CHỮ */}
      <div className="relative flex flex-col justify-center px-(--pad) pt-6 pb-7 lg:order-1 lg:h-full lg:py-[clamp(2rem,7vh,5.5rem)] lg:pr-[clamp(2.5rem,5vw,6rem)] lg:pl-(--gutter)">
        <p className="hero-rise text-sm text-ink-soft lg:text-base" style={d(100)}>
          {hero.kicker}
        </p>
        <h1
          id="hero-title"
          className="hero-rise mt-3 font-serif text-[clamp(2.5rem,9.4vw,3.75rem)] leading-[1.06] font-light tracking-normal text-ink lg:mt-6 lg:text-[clamp(3.5rem,5vw,7rem)] lg:leading-[1.04]"
          style={d(200)}
        >
          {nb(hero.title[0])}
          <br />
          {nb(hero.title[1])}
        </h1>
        <p
          className="hero-rise mt-4 max-w-[540px] text-base leading-[1.7] text-ink-soft lg:mt-7 lg:text-lg"
          style={d(350)}
        >
          {nb(hero.lead)}
        </p>
        <div className="hero-rise mt-6 grid grid-cols-2 gap-3 sm:flex sm:flex-wrap lg:mt-10" style={d(500)}>
          <BookingButton className={`${btn.primary} px-3 sm:px-7`}>Đặt lịch tư vấn</BookingButton>
          <a href="#bo-suu-tap" className={`${btn.outline} px-3 sm:px-7`}>
            Xem bộ sưu tập
          </a>
        </div>
      </div>
    </section>
  )
}
