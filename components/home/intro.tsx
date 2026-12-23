import Image from 'next/image'
import { homeCopy } from '@/lib/site-config'
import { nb } from '@/lib/text'
import { textLink } from '@/components/ui/button-styles'
import { ArrowRight } from '@/components/ui/icons'

/** Section 3 — Giới thiệu ngắn (nền #FAFAFA): một ảnh + một đoạn văn, không trang trí thêm. */
export function Intro() {
  const { intro } = homeCopy
  return (
    <section id="gioi-thieu" aria-labelledby="intro-title" className="border-t border-line bg-mist py-16 md:py-24">
      <div className="container-page grid items-center gap-10 lg:grid-cols-12 lg:gap-8">
        <div
          data-reveal="up"
          className="relative aspect-[4/5] overflow-hidden rounded-media sm:max-lg:mr-[25%] lg:col-span-5"
        >
          <Image
            src="/images/bo-suu-tap/trang-tinh-khoi/trang-tinh-khoi-02.jpg"
            alt="Cô dâu giơ cao bó hoa trắng, chú rể đứng cạnh trong studio sáng"
            fill
            sizes="(min-width: 1024px) 40vw, (min-width: 640px) 75vw, 100vw"
            className="reveal-zoom object-cover object-[50%_30%]"
          />
        </div>

        <div data-reveal="up" className="lg:col-span-6 lg:col-start-7">
          <h2
            id="intro-title"
            className="font-serif text-[clamp(2.5rem,1.4rem+3.4vw,5.25rem)] leading-[1.04] font-light tracking-normal text-ink"
          >
            {nb(intro.title)}
          </h2>
          <p className="mt-6 max-w-[580px] text-base leading-[1.8] text-ink-soft md:mt-10 md:text-lg">
            {nb(intro.body)}
          </p>
          <a href="#dich-vu" className={`${textLink} mt-6 md:mt-8`}>
            Xem các dịch vụ
            <ArrowRight width={16} height={16} className="transition-transform duration-200 group-hover:translate-x-1" />
          </a>
        </div>
      </div>
    </section>
  )
}
