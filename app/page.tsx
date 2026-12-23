import { BookingProvider } from '@/components/booking/booking-provider'
import { SiteHeader } from '@/components/layout/site-header'
import { SiteFooter } from '@/components/layout/site-footer'
import { FloatingContact } from '@/components/layout/floating-contact'
import { RevealObserver } from '@/components/reveal-observer'
import { Hero } from '@/components/home/hero'
import { Intro } from '@/components/home/intro'
import { Services } from '@/components/home/services'
import { Collections } from '@/components/home/collections'
import { Dresses } from '@/components/home/dresses'
import { CtaBooking } from '@/components/home/cta-booking'

/**
 * Trang chủ — landing page một trang, 8 section theo thứ tự FR-01:
 * Header · Hero · Giới thiệu · 6 Dịch vụ · Bộ sưu tập (FR-02) · Kho váy (FR-03) · CTA đặt lịch (FR-04) · Footer (FR-05)
 */
export default function Home() {
  return (
    <BookingProvider>
      <a href="#noi-dung" className="skip-link">
        Bỏ qua menu, tới nội dung
      </a>
      <SiteHeader />
      <main id="noi-dung" className="flex-1">
        <Hero />
        <Intro />
        <Services />
        <Collections />
        <Dresses />
        <CtaBooking />
      </main>
      <SiteFooter />
      <FloatingContact />
      <RevealObserver />
    </BookingProvider>
  )
}
