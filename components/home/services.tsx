import { homeCopy, services } from '@/lib/site-config'
import { nb } from '@/lib/text'
import { SectionHeading } from '@/components/ui/section-heading'
import { textLink } from '@/components/ui/button-styles'
import { ArrowRight } from '@/components/ui/icons'
import { BookingButton } from '@/components/booking/booking-button'

/**
 * Section 4 — 6 dịch vụ NGANG HÀNG (REQUIREMENTS mục 4, 6.1):
 * lưới đều 3 cột × 2 hàng (desktop), 2 cột (tablet), 1 cột (mobile), đúng thứ tự mục 5.
 * Chia ô bằng đường kẻ mảnh (gap-px trên nền `line`) thay cho thẻ bo góc — gọn, không lặp khung.
 * Câu "liên hệ để nhận báo giá" nói MỘT lần ở phần mô tả, không lặp trong từng ô.
 * Mỗi ô có liên kết "Đặt lịch" riêng → mở form với đúng dịch vụ đó được chọn sẵn.
 */
export function Services() {
  const { services: copy } = homeCopy
  return (
    <section id="dich-vu" aria-labelledby="services-title" className="border-t border-line bg-paper py-16 md:py-24">
      <div className="container-page">
        <SectionHeading id="services-title" title={copy.title} note={copy.note} />

        <ul
          data-reveal="up"
          className="grid gap-px border-y border-line bg-line md:grid-cols-2 lg:grid-cols-3"
        >
          {services.map((s) => (
            <li
              key={s.id}
              className="flex flex-col bg-paper py-6 md:p-8 md:max-lg:odd:pl-0 lg:py-10 lg:[&:nth-child(3n+1)]:pl-0 xl:px-10"
            >
              <h3 className="font-serif text-[28px] leading-[1.12] font-normal text-ink md:text-[clamp(1.75rem,1.2rem+1vw,2.25rem)]">
                {nb(s.name)}
              </h3>
              <p className="mt-3 max-w-[360px] text-base leading-[1.65] text-ink-soft">{s.summary}</p>
              <BookingButton
                prefill={{ services: [s.id] }}
                aria-label={`Đặt lịch: ${s.name}`}
                className={`${textLink} mt-4 self-start md:mt-auto md:pt-6`}
              >
                Đặt lịch
                <ArrowRight width={16} height={16} className="transition-transform duration-200 group-hover:translate-x-1" />
              </BookingButton>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
