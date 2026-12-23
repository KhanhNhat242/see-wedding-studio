import { homeCopy } from '@/lib/site-config'
import { nb } from '@/lib/text'
import { ServicesCarousel } from './services-carousel'

/**
 * Section 4 — 6 dịch vụ NGANG HÀNG (REQUIREMENTS mục 4, 6.1): carousel xếp tầng theo ảnh mẫu,
 * gắn với thanh cuộn — section được ghim, cuộn trong section sẽ chuyển lần lượt 6 dịch vụ (đúng thứ tự mục 5).
 * Câu "liên hệ để nhận báo giá" nói MỘT lần ở phần mô tả khối.
 */
export function Services() {
  const { services: copy } = homeCopy
  return (
    <section id="dich-vu" aria-labelledby="services-title" className="border-t border-line bg-paper">
      <ServicesCarousel
        heading={
          <div className="container-page text-center">
            <h2
              id="services-title"
              className="mx-auto max-w-[900px] font-serif text-[clamp(2rem,min(1.3rem+2.6vw,7vh),4.25rem)] leading-[1.04] font-light tracking-normal text-ink"
            >
              {nb(copy.title)}
            </h2>
          </div>
        }
      />
    </section>
  )
}
