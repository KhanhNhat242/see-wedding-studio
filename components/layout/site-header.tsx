'use client'

import Image from 'next/image'
import { useEffect, useRef, useState } from 'react'
import { navItems, site } from '@/lib/site-config'
import { btn } from '@/components/ui/button-styles'
import { ArrowRight, Close, Menu, Phone } from '@/components/ui/icons'
import { BookingButton } from '@/components/booking/booking-button'
import { useScrollLock } from '@/components/ui/use-scroll-lock'

/**
 * Tông của header theo phần nằm ngay bên dưới nó:
 * - photo: đang nằm trên ẢNH hero → nền trong suốt, chữ/logo trắng (+ lớp phủ tối nhẹ để đủ tương phản)
 * - paper: đã qua ảnh nhưng còn trong hero (nền trắng) → nền trong suốt, chữ/logo đen
 * - solid: đã cuộn qua hết hero → nền trắng + đường kẻ dưới như bình thường (trượt xuống 300ms)
 */
type Tone = 'photo' | 'paper' | 'solid'

export function SiteHeader() {
  // Trang chủ mở ở đầu trang → mặc định "photo" để không nháy màu khi tải
  const [tone, setTone] = useState<Tone>('photo')
  const [menuOpen, setMenuOpen] = useState(false)
  const headerRef = useRef<HTMLElement>(null)

  useEffect(() => {
    let frame = 0
    const update = () => {
      frame = 0
      const hh = headerRef.current?.offsetHeight ?? 64
      const hero = document.getElementById('trang-chu')
      if (!hero) return setTone('solid')
      const edge = hero.querySelector('[data-hero-edge]')
      const edgeTop = edge ? edge.getBoundingClientRect().top : 0
      const heroBottom = hero.getBoundingClientRect().bottom
      // Đổi tông khi mép ảnh đi qua giữa header → chữ không bao giờ nằm trên nền cùng màu
      setTone(edgeTop > hh * 0.55 ? 'photo' : heroBottom > hh ? 'paper' : 'solid')
    }
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update)
    }
    update()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll)
    return () => {
      cancelAnimationFrame(frame)
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
    }
  }, [])

  // Menu mobile mở → khoá cuộn trang phía sau
  useScrollLock(menuOpen)

  // Đóng menu bằng phím Esc; nới màn hình lên desktop (menu bị ẩn) thì đóng luôn để mở khoá cuộn
  useEffect(() => {
    if (!menuOpen) return
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setMenuOpen(false)
    const mq = window.matchMedia('(min-width: 1024px)')
    const onWide = () => mq.matches && setMenuOpen(false)
    window.addEventListener('keydown', onKey)
    mq.addEventListener('change', onWide)
    return () => {
      window.removeEventListener('keydown', onKey)
      mq.removeEventListener('change', onWide)
    }
  }, [menuOpen])

  const light = tone === 'photo'
  const solid = tone === 'solid'
  const fg = light ? 'text-paper' : 'text-ink'

  return (
    <>
    <header
      ref={headerRef}
      data-tone={tone}
      className={`sticky top-0 z-40 h-(--header-h) ${light ? 'on-dark' : ''}`}
    >
      {/* Lớp phủ tối nhẹ phía trên ảnh — giữ chữ trắng đọc được cả khi trời/mây sáng */}
      <div
        aria-hidden
        className={`pointer-events-none absolute inset-0 bg-linear-to-b from-ink/45 via-ink/20 to-transparent transition-opacity duration-300 ${
          light ? 'opacity-100' : 'opacity-0'
        }`}
      />
      {/* Còn trong hero nhưng đã qua ảnh: nền trắng mờ dần xuống — trùng màu nền hero nên vẫn "hoà" vào hero,
          đồng thời che hoạ tiết hoa lá khi nó trôi qua sau menu → chữ đen không bị chìm */}
      <div
        aria-hidden
        className={`pointer-events-none absolute inset-x-0 top-0 h-[135%] bg-linear-to-b from-paper from-60% to-transparent transition-opacity duration-300 ${
          tone === 'paper' ? 'opacity-100' : 'opacity-0'
        }`}
      />
      {/* Nền trắng khi đã qua hero — tách khỏi <header> để backdrop-filter không "nhốt" menu mobile (position: fixed) */}
      <div
        aria-hidden
        className={`header-solid-bg pointer-events-none absolute inset-0 border-b border-line bg-paper/95 backdrop-blur-sm transition-opacity duration-300 ${
          solid ? 'is-in opacity-100' : 'opacity-0'
        }`}
      />

      <div className="relative container-page grid h-full grid-cols-[auto_1fr_auto] items-center gap-6 py-3.5 lg:py-4">
        <a href="#trang-chu" aria-label={`${site.name} — về đầu trang`} className="relative block h-full">
          <Image
            src={site.logo.dark}
            alt={site.name}
            width={site.logo.width}
            height={site.logo.height}
            preload
            sizes="80px"
            className={`h-full w-auto transition-opacity duration-300 ${light ? 'opacity-0' : 'opacity-100'}`}
          />
          <Image
            src={site.logo.light}
            alt=""
            width={site.logo.width}
            height={site.logo.height}
            preload
            sizes="80px"
            className={`absolute inset-0 h-full w-auto transition-opacity duration-300 ${light ? 'opacity-100' : 'opacity-0'}`}
          />
        </a>

        <nav aria-label="Điều hướng chính" className="hidden justify-center lg:flex">
          <ul className="flex items-center gap-[clamp(1.5rem,2.6vw,3rem)]">
            {navItems.map((item) => (
              <li key={item.href}>
                <a
                  href={item.href}
                  className={`group relative py-2 text-[15px] font-medium transition-colors duration-300 ${fg}`}
                >
                  {item.label}
                  <span className="absolute inset-x-0 -bottom-0.5 h-px origin-left scale-x-0 bg-current transition-transform duration-300 ease-out group-hover:scale-x-100" />
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="col-start-3 flex items-center gap-2">
          <a
            href={site.links.tel}
            className={`mr-3 hidden items-center gap-2 text-[15px] font-medium tabular-nums transition-colors duration-300 xl:inline-flex ${
              light ? 'text-paper/90 hover:text-paper' : 'text-ink-soft hover:text-ink'
            }`}
          >
            <Phone width={16} height={16} />
            {site.phoneDisplay}
          </a>
          <BookingButton className={`${light ? btn.smallInverse : btn.small} hidden sm:inline-flex`}>
            Đặt lịch
          </BookingButton>
          <button
            type="button"
            onClick={() => setMenuOpen(true)}
            aria-label="Mở menu"
            aria-expanded={menuOpen}
            className={`inline-flex h-11 items-center gap-2 rounded-control px-2 text-[15px] font-medium transition-colors duration-300 lg:hidden ${
              light ? 'text-paper hover:bg-paper/15' : 'text-ink hover:bg-mist'
            }`}
          >
            Menu
            <Menu width={22} height={22} />
          </button>
        </div>
      </div>
    </header>

      {/* Menu mobile — đặt NGOÀI <header> để không thừa hưởng tông chữ trắng / .on-dark.
          Phủ kín đúng chiều cao màn hình (dvh, tính cả khi thanh địa chỉ co giãn); màn hình quá thấp
          (điện thoại xoay ngang) thì cuộn bên trong menu, trang phía sau vẫn bị khoá. */}
      <div
        className={`fixed inset-0 z-50 flex h-dvh flex-col overflow-y-auto overscroll-contain bg-paper transition-[opacity,visibility] duration-300 lg:hidden ${
          menuOpen ? 'visible opacity-100' : 'invisible opacity-0'
        }`}
        aria-hidden={!menuOpen}
      >
        <div className="container-page flex h-(--header-h) items-center justify-between py-3.5">
          <Image
            src={site.logo.dark}
            alt={site.name}
            width={site.logo.width}
            height={site.logo.height}
            sizes="80px"
            className="h-full w-auto"
          />
          <button
            type="button"
            onClick={() => setMenuOpen(false)}
            aria-label="Đóng menu"
            tabIndex={menuOpen ? 0 : -1}
            className="grid size-11 place-items-center rounded-control text-ink transition-colors duration-200 hover:bg-mist"
          >
            <Close width={24} height={24} />
          </button>
        </div>
        <nav aria-label="Điều hướng di động" className="container-page flex flex-1 flex-col justify-center">
          <ul className="border-t border-line">
            {navItems.map((item) => (
              <li key={item.href} className="border-b border-line">
                <a
                  href={item.href}
                  onClick={() => setMenuOpen(false)}
                  tabIndex={menuOpen ? 0 : -1}
                  className="flex items-center justify-between py-5 font-serif text-[32px] leading-none text-ink"
                >
                  {item.label}
                  <ArrowRight width={20} height={20} className="text-ink-mute" />
                </a>
              </li>
            ))}
          </ul>
        </nav>
        <div className="container-page grid grid-cols-2 gap-3 pb-8">
          <a href={site.links.tel} tabIndex={menuOpen ? 0 : -1} className={btn.outline}>
            <Phone width={16} height={16} /> Gọi
          </a>
          <BookingButton tabIndex={menuOpen ? 0 : -1} onOpened={() => setMenuOpen(false)} className={btn.primary}>
            Đặt lịch
          </BookingButton>
        </div>
      </div>
    </>
  )
}
