import Image from "next/image";
import { homeCopy, site } from "@/lib/site-config";
import { nb } from "@/lib/text";
import { btn } from "@/components/ui/button-styles";
import { BookingButton } from "@/components/booking/booking-button";
import { BlurText, wordCount } from "@/components/ui/blur-text";
import { HeroParallax } from "./hero-parallax";

const d = (ms: number) => ({ "--d": `${ms}ms` }) as React.CSSProperties;

// Ảnh ngoại cảnh thật của studio (khách gửi 23/12/2026)
const MAIN = "/images/hero/ngoai-canh-doi-co-panorama.jpg";

/**
 * Section 2 — Hero (Hero-Centric), bố cục theo mẫu thiệp cưới:
 * dải ảnh tràn ngang phía trên, mép dưới cắt theo hoạ tiết hoa lá (ảnh lộ qua hình hoa lá, xem
 * .hero-photo-mask trong globals.css) → tiêu đề serif căn giữa → dòng thông tin có vạch ngăn
 * (tên | tỉnh | SĐT) → đoạn ngắn → 2 hành động. Khung đường kẻ mảnh lồng bên trong.
 * Vừa đúng 1 màn hình: cao 100svh (trong khoảng 680–960px — màn hình lớn không kéo hero cao mãi),
 * kéo lên dưới header trong suốt; menu nằm trong khung viền như mẫu.
 */
export function Hero() {
  const { hero } = homeCopy;
  return (
    <section
      id="trang-chu"
      aria-labelledby="hero-title"
      className="relative -mt-(--header-h) flex h-svh min-h-[680px] max-h-[960px] flex-col overflow-hidden bg-paper"
    >
      {/* DẢI ẢNH — luồn dưới header trong suốt (hero kéo lên bằng -mt header); co giãn lấp phần còn lại;
          phần đáy là hoạ tiết hoa lá */}
      <div className="hero-photo-mask relative min-h-[40%] flex-1">
        <div className="hero-image absolute inset-0" style={d(150)}>
          <HeroParallax>
            <Image
              src={MAIN}
              alt="Cô dâu chú rể chụp ảnh cưới ngoại cảnh trên đồi cỏ, voan cưới bay trong gió"
              fill
              preload
              sizes="100vw"
              className="object-cover object-[53%_50%] md:object-[52%_55%] lg:object-[50%_58%]"
            />
          </HeroParallax>
        </div>
        {/* Mốc mép thẳng của ảnh (phía trên hoạ tiết) — header dùng để đổi tông chữ trắng ↔ đen */}
        <span
          aria-hidden
          data-hero-edge
          className="absolute inset-x-0 bottom-[calc(var(--orn-h)-var(--orn-e))] h-px"
        />
      </div>

      {/* NỘI DUNG — căn giữa, ngay dưới hoạ tiết */}
      <div className="relative flex shrink-0 flex-col items-center px-(--pad) pb-[clamp(2rem,6vh,4.5rem)] text-center">
        <h1
          id="hero-title"
          className="mt-2 font-serif text-[clamp(2.25rem,min(5.2vw,8.6vh),6rem)] leading-[1.04] font-light tracking-normal text-ink lg:mt-3 lg:text-[clamp(2.75rem,min(4vw,7vh),5rem)]"
        >
          {/* Hiện từng từ mờ → rõ (ngoại lệ stagger chỉ cho tiêu đề hero — AGENTS.md mục 3) */}
          <BlurText text={nb(hero.title[0])} />
          {/* desktop: một dòng như tên trên thiệp; nhỏ hơn: tách ở dấu phẩy */}
          <br className="lg:hidden" />
          <span className="hidden lg:inline"> </span>
          <BlurText text={nb(hero.title[1])} startIndex={wordCount(hero.title[0])} />
        </h1>

        <p
          className="hero-rise mt-2 max-w-[520px] text-base leading-[1.7] text-ink-soft lg:mt-3"
          style={d(1000)}
        >
          {/* Vệt sáng lướt lặp liên tục (ngoại lệ được duyệt — AGENTS.md mục 3) */}
          <span className="shiny-text">{nb(hero.lead)}</span>
        </p>

        <div
          className="hero-rise mt-6 grid w-full max-w-[360px] grid-cols-2 gap-3 sm:flex sm:w-auto sm:max-w-none lg:mt-8"
          style={d(1150)}
        >
          <BookingButton className={`${btn.primary} px-3 sm:px-7`}>
            Đặt lịch tư vấn
          </BookingButton>
          <a href="#bo-suu-tap" className={`${btn.outline} px-3 sm:px-7`}>
            Xem bộ sưu tập
          </a>
        </div>
      </div>

      {/* Khung đường kẻ mảnh lồng bên trong, như viền thiệp */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-2 rounded-panel border border-line md:inset-2.5 lg:inset-3"
      />
    </section>
  );
}
