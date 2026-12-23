import Image from 'next/image'
import { homeCopy, site } from '@/lib/site-config'
import { nb } from '@/lib/text'
import { btn } from '@/components/ui/button-styles'
import { ArrowRight } from '@/components/ui/icons'
import { BookingButton } from '@/components/booking/booking-button'

/** Section 7 — CTA đặt lịch trên nền đen: điểm dừng thị giác trước footer. */
export function CtaBooking() {
  const { cta } = homeCopy
  return (
    <section
      id="dat-lich"
      aria-labelledby="cta-title"
      className="on-dark relative overflow-hidden bg-ink text-paper lg:min-h-[560px]"
    >
      {/* Ảnh nền tối hoà vào nền đen — mobile ở trên, desktop nửa phải tràn mép */}
      <div className="relative h-[52vw] max-h-[420px] min-h-[240px] lg:absolute lg:inset-y-0 lg:right-0 lg:h-auto lg:max-h-none lg:w-[52%]">
        <Image
          src="/images/bo-suu-tap/studio-nen-toi/studio-nen-toi-01.jpg"
          alt="Cô dâu chú rể dưới ánh đèn studio trên nền tối"
          fill
          sizes="(min-width: 1024px) 52vw, 100vw"
          className="object-cover object-[50%_30%] opacity-90"
        />
        <div className="absolute inset-0 bg-[linear-gradient(to_top,var(--color-ink)_0%,transparent_55%)] lg:bg-[linear-gradient(to_right,var(--color-ink)_0%,rgb(10_10_10/0.55)_30%,transparent_70%)]" />
      </div>

      <div className="relative container-page py-15 md:py-24">
        <div data-reveal="up" className="max-w-[600px] lg:w-1/2 lg:max-w-[640px]">
          <h2
            id="cta-title"
            className="font-serif text-[clamp(2.5rem,1.4rem+3.4vw,5.25rem)] leading-[1.04] font-light tracking-normal md:mt-5"
          >
            {nb(cta.title)}
          </h2>
          <p
            className="mt-7 max-w-[540px] text-base leading-[1.8] text-on-dark-soft md:mt-12 md:text-lg"
          >
            {nb(cta.body)}
          </p>
          <div className="mt-8 grid grid-cols-2 gap-3 sm:flex sm:flex-wrap md:mt-10">
            <BookingButton className={`${btn.inverse} px-4 sm:px-8`}>
              Đặt lịch ngay <ArrowRight width={16} height={16} className="hidden sm:block" />
            </BookingButton>
            <a
              href={site.links.zalo}
              target="_blank"
              rel="noopener noreferrer"
              className={`${btn.outlineInverse} px-4 sm:px-8`}
            >
              Nhắn Zalo
            </a>
          </div>
          <p className="mt-6 text-base text-on-dark-soft">
            Hoặc gọi trực tiếp{' '}
            <a href={site.links.tel} className="inline-flex min-h-11 items-center font-medium whitespace-nowrap text-paper underline underline-offset-4 decoration-on-dark-soft transition-colors duration-200 hover:decoration-paper">
              {site.phoneDisplay}
            </a>
          </p>
        </div>
      </div>
    </section>
  )
}
