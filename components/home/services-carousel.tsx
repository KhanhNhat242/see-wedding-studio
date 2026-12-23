'use client'

import Image from 'next/image'
import { useEffect, useRef, useState, type KeyboardEvent, type PointerEvent, type ReactNode } from 'react'
import { services } from '@/lib/site-config'
import { nb } from '@/lib/text'
import { textLink } from '@/components/ui/button-styles'
import { ArrowLeft, ArrowRight } from '@/components/ui/icons'
import { BookingButton } from '@/components/booking/booking-button'

const N = services.length
/** Quãng cuộn (theo chiều cao màn hình) cho mỗi lần chuyển sang dịch vụ kế tiếp */
const STEP_SVH = 45

/** x: dịch ngang (theo % bề rộng thẻ, mobile/tablet); k: tỉ lệ của --reach (desktop) */
type Slot = { x: number; k?: number; scale: number; z: number; opacity: number }

/**
 * Dịch ngang, thu nhỏ, lớp chồng theo khoảng cách tới thẻ đang chọn.
 * Phần tử cuối của mỗi bộ là vị trí ẩn (opacity 0) cho các thẻ xa hơn.
 */
const LAYOUT_NARROW: Slot[] = [
  { x: 0, scale: 1, z: 30, opacity: 1 },
  { x: 64, scale: 0.84, z: 20, opacity: 1 },
  { x: 116, scale: 0.7, z: 10, opacity: 1 },
  { x: 150, scale: 0.6, z: 0, opacity: 0 },
]
/**
 * Desktop (lg+): 3 thẻ mỗi bên, thẻ bên thu nhỏ ít (theo ảnh mẫu). Thẻ bị giới hạn bởi chiều cao
 * màn hình nên khi màn hình rộng mà thấp, các thẻ trải theo --reach (khoảng từ tâm tới thẻ ngoài cùng,
 * sát mép section) thay vì chụm giữa; trần 2.9 × bề rộng thẻ để thẻ không rời nhau quá xa.
 * Màn hình hẹp hơn → các thẻ tự chồng mép nhiều hơn, không bị cắt ở mép.
 */
const LAYOUT_WIDE: Slot[] = [
  { x: 0, k: 0, scale: 1, z: 40, opacity: 1 },
  { x: 84, k: 0.38, scale: 0.88, z: 30, opacity: 1 },
  { x: 157, k: 0.71, scale: 0.78, z: 20, opacity: 1 },
  { x: 221, k: 1, scale: 0.7, z: 10, opacity: 1 },
  { x: 260, k: 1.18, scale: 0.6, z: 0, opacity: 0 },
]

/**
 * Thẻ phụ hai bên: mờ nhẹ + nhạt màu dần theo khoảng cách; thẻ đang chọn giữ nguyên màu gốc.
 * Chỉ áp lên ảnh (lõi thẻ), khung trắng giữ nét.
 */
const blurOf = (d: number) =>
  d === 0 ? 'none' : d === 1 ? 'blur(1.5px) saturate(0.85) brightness(0.94)' : 'blur(2.5px) saturate(0.75) brightness(0.9)'

/** Vị trí ngang của một thẻ (cộng thêm vào -50% để căn giữa) */
const offset = (l: Slot, sign: number) =>
  l.k === undefined
    ? `${sign * l.x}%`
    : `${sign} * var(--reach) * ${l.k}`

/**
 * Carousel 6 dịch vụ xếp tầng (coverflow), GẮN VỚI THANH CUỘN: section được ghim (sticky) trong
 * khi cuộn qua một quãng dài; tiến độ cuộn quyết định dịch vụ đang chọn (1 → 6, thẳng hàng).
 * Mũi tên / chấm / bấm thẻ / vuốt / phím ←→ đều cuộn trang tới đúng vị trí → luôn khớp nhau.
 * `heading` là tiêu đề section (render bên server), nằm trong phần được ghim.
 */
export function ServicesCarousel({ heading }: { heading: ReactNode }) {
  const [active, setActive] = useState(0)
  const [wide, setWide] = useState(false)
  const track = useRef<HTMLDivElement>(null)
  const startX = useRef<number | null>(null)
  const current = services[active]
  const layout = wide ? LAYOUT_WIDE : LAYOUT_NARROW
  const far = layout.length - 1

  // Bộ bố cục theo bề rộng màn hình (khớp breakpoint lg của Tailwind)
  useEffect(() => {
    const mq = window.matchMedia('(min-width: 1024px)')
    const sync = () => setWide(mq.matches)
    sync()
    mq.addEventListener('change', sync)
    return () => mq.removeEventListener('change', sync)
  }, [])

  // Tiến độ cuộn trong section → chỉ số dịch vụ
  useEffect(() => {
    let raf = 0
    const update = () => {
      raf = 0
      const el = track.current
      if (!el) return
      const r = el.getBoundingClientRect()
      const total = r.height - window.innerHeight
      const p = total > 0 ? Math.min(1, Math.max(0, -r.top / total)) : 0
      setActive(Math.min(N - 1, Math.floor(p * N)))
    }
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update)
    }
    update()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll)
    return () => {
      cancelAnimationFrame(raf)
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
    }
  }, [])

  /** Cuộn trang tới giữa quãng của dịch vụ i */
  const go = (i: number) => {
    const el = track.current
    if (!el) return
    const idx = Math.min(N - 1, Math.max(0, i))
    const r = el.getBoundingClientRect()
    const total = r.height - window.innerHeight
    const top = window.scrollY + r.top + (total * (idx + 0.5)) / N
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    window.scrollTo({ top, behavior: reduce ? 'auto' : 'smooth' })
  }

  const onKey = (e: KeyboardEvent) => {
    if (e.key !== 'ArrowRight' && e.key !== 'ArrowLeft') return
    e.preventDefault()
    go(active + (e.key === 'ArrowRight' ? 1 : -1))
  }
  const onDown = (e: PointerEvent) => {
    if (e.pointerType !== 'mouse') startX.current = e.clientX
  }
  const onUp = (e: PointerEvent) => {
    if (startX.current === null) return
    const dx = e.clientX - startX.current
    startX.current = null
    if (Math.abs(dx) > 40) go(active + (dx < 0 ? 1 : -1))
  }

  const arrow =
    'inline-flex size-11 items-center justify-center rounded-full text-ink transition-[background-color,opacity] duration-200 hover:bg-mist disabled:pointer-events-none disabled:opacity-30'

  return (
    <div ref={track} style={{ height: `calc(100svh + ${(N - 1) * STEP_SVH}svh)` }}>
      <div className="sticky top-0 flex h-svh flex-col justify-center pt-(--header-h) pb-6 [@media(max-height:760px)]:pb-2">
        {heading}

        <div
          role="region"
          aria-roledescription="carousel"
          aria-label="Các dịch vụ"
          onKeyDown={onKey}
          className="mt-[clamp(1rem,3vh,2.5rem)]"
        >
          {/* SÂN KHẤU — cỡ thẻ theo cả bề rộng lẫn chiều cao màn hình để cả khối vừa một màn hình */}
          <div
            className="relative mx-auto h-[calc(var(--card-w)*4/3)] touch-pan-y overflow-x-clip [--card-w:clamp(140px,min(66vw,(100svh-25rem)*0.75),280px)] sm:[--card-w:clamp(160px,(100svh-29rem)*0.75,320px)] lg:[--card-w:clamp(200px,(100svh-29rem)*0.75,380px)] xl:[--card-w:clamp(220px,(100svh-29rem)*0.75,420px)] lg:[--reach:min(50vw_-_var(--pad)_-_var(--card-w)*0.35,var(--card-w)*2.9)]"
            onPointerDown={onDown}
            onPointerUp={onUp}
            onPointerCancel={() => (startX.current = null)}
          >
            {services.map((s, i) => {
              const o = i - active
              const l = layout[Math.min(far, Math.abs(o))]
              const isActive = o === 0
              const hidden = Math.abs(o) >= far
              return (
                <button
                  key={s.id}
                  type="button"
                  onClick={() => go(i)}
                  tabIndex={isActive || hidden ? -1 : 0}
                  aria-hidden={hidden || undefined}
                  aria-label={isActive ? undefined : `Xem dịch vụ: ${s.name}`}
                  aria-current={isActive || undefined}
                  className={`coverflow-card absolute top-0 left-1/2 aspect-[3/4] w-(--card-w) rounded-card border border-line bg-paper p-1.5 ${
                    isActive ? 'cursor-default' : 'cursor-pointer'
                  } ${hidden ? 'pointer-events-none' : ''}`}
                  style={{
                    transform: `translateX(calc(-50% + ${offset(l, Math.sign(o))})) scale(${l.scale})`,
                    zIndex: l.z,
                    opacity: l.opacity,
                  }}
                >
                  <span
                    className="coverflow-media relative block h-full w-full overflow-hidden rounded-card-inner bg-mist"
                    style={{ filter: blurOf(Math.abs(o)) }}
                  >
                    {s.image ? (
                      <Image
                        src={s.image.src}
                        alt={isActive ? s.image.alt : ''}
                        fill
                        sizes={s.image.sizes ?? '(min-width: 1280px) 420px, (min-width: 1024px) 380px, 320px'}
                        className="object-cover"
                        style={{ objectPosition: s.image.position }}
                      />
                    ) : (
                      // Chưa có ảnh thật cho dịch vụ này → thẻ chữ trung tính, không mượn ảnh khác
                      <span className="flex h-full flex-col items-center justify-center gap-3 bg-ink px-6 text-center">
                        <span className="font-serif text-[28px] leading-tight font-light text-paper">{nb(s.name)}</span>
                        <span className="text-sm text-on-dark-soft">Ảnh mẫu đang cập nhật</span>
                      </span>
                    )}
                  </span>
                </button>
              )
            })}
          </div>

          {/* ĐIỀU KHIỂN — mũi tên + chấm (vùng bấm 44px) */}
          <div className="mt-[clamp(0.5rem,2.5vh,2rem)] flex items-center justify-center gap-2">
            <button type="button" onClick={() => go(active - 1)} disabled={active === 0} aria-label="Dịch vụ trước" className={arrow}>
              <ArrowLeft width={18} height={18} />
            </button>
            <div className="flex items-center">
              {services.map((s, i) => (
                <button
                  key={s.id}
                  type="button"
                  onClick={() => go(i)}
                  aria-label={`${i + 1} / ${N}: ${s.name}`}
                  aria-current={i === active || undefined}
                  className="group inline-flex h-11 w-7 items-center justify-center"
                >
                  <span
                    className={`block h-2 rounded-full transition-[width,background-color] duration-300 ${
                      i === active ? 'w-5 bg-ink' : 'w-2 bg-ink-mute/50 group-hover:bg-ink-mute'
                    }`}
                  />
                </button>
              ))}
            </div>
            <button
              type="button"
              onClick={() => go(active + 1)}
              disabled={active === N - 1}
              aria-label="Dịch vụ tiếp theo"
              className={arrow}
            >
              <ArrowRight width={18} height={18} />
            </button>
          </div>

          {/* MÔ TẢ dịch vụ đang chọn — giữ chiều cao tối thiểu để khối không nhảy khi đổi */}
          <div
            aria-live="polite"
            className="mx-auto mt-[clamp(0.25rem,1.5vh,1.25rem)] flex min-h-[9.5rem] max-w-[520px] [@media(max-height:760px)]:min-h-0 flex-col items-center text-center"
          >
            <h3 className="font-serif text-[clamp(1.6rem,1.2rem+1.1vw,2.25rem)] leading-[1.12] font-normal text-ink">
              {nb(current.name)}
            </h3>
            <p className="mt-2 text-base leading-[1.6] text-ink-soft md:text-lg">{current.summary}</p>
          </div>
        </div>
      </div>
    </div>
  )
}
