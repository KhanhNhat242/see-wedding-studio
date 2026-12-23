'use client'

import Image from 'next/image'
import { useEffect, useState } from 'react'
import { navItems, site } from '@/lib/site-config'
import { btn } from '@/components/ui/button-styles'
import { ArrowRight, Close, Menu, Phone } from '@/components/ui/icons'
import { BookingButton } from '@/components/booking/booking-button'

export function SiteHeader() {
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    document.body.style.overflow = menuOpen ? 'hidden' : ''
    return () => {
      document.body.style.overflow = ''
    }
  }, [menuOpen])

  return (
    <header
      className={`sticky top-0 z-40 h-(--header-h) bg-paper/95 backdrop-blur-sm transition-[border-color] duration-300 ${
        scrolled ? 'border-b border-line' : 'border-b border-transparent'
      }`}
    >
      <div className="container-page grid h-full grid-cols-[auto_1fr_auto] items-center gap-6 py-3.5 lg:py-4">
        <a href="#trang-chu" aria-label={`${site.name} — về đầu trang`} className="relative block h-full">
          <Image
            src={site.logo.dark}
            alt={site.name}
            width={site.logo.width}
            height={site.logo.height}
            preload
            sizes="80px"
            className="h-full w-auto"
          />
        </a>

        <nav aria-label="Điều hướng chính" className="hidden justify-center lg:flex">
          <ul className="flex items-center gap-[clamp(1.5rem,2.6vw,3rem)]">
            {navItems.map((item) => (
              <li key={item.href}>
                <a
                  href={item.href}
                  className="group relative py-2 text-[15px] font-medium text-ink"
                >
                  {item.label}
                  <span className="absolute inset-x-0 -bottom-0.5 h-px origin-left scale-x-0 bg-ink transition-transform duration-300 ease-out group-hover:scale-x-100" />
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="col-start-3 flex items-center gap-2">
          <a
            href={site.links.tel}
            className="mr-3 hidden items-center gap-2 text-[15px] font-medium text-ink-soft tabular-nums transition-colors duration-200 hover:text-ink xl:inline-flex"
          >
            <Phone width={16} height={16} />
            {site.phoneDisplay}
          </a>
          <BookingButton className={`${btn.small} hidden sm:inline-flex`}>Đặt lịch</BookingButton>
          <button
            type="button"
            onClick={() => setMenuOpen(true)}
            aria-label="Mở menu"
            aria-expanded={menuOpen}
            className="inline-flex h-11 items-center gap-2 rounded-control px-2 text-[15px] font-medium text-ink transition-colors duration-200 hover:bg-mist lg:hidden"
          >
            Menu
            <Menu width={22} height={22} />
          </button>
        </div>
      </div>

      {/* Menu mobile */}
      <div
        className={`fixed inset-0 z-50 flex flex-col bg-paper transition-[opacity,visibility] duration-400 lg:hidden ${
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
    </header>
  )
}
