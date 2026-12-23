import Image from 'next/image'
import { homeCopy, navItems, site } from '@/lib/site-config'
import { nb } from '@/lib/text'
import { ArrowUpRight } from '@/components/ui/icons'

const heading = 'mb-3 text-sm text-ink-mute'
const linkCls =
  'inline-flex min-h-11 items-center gap-2 text-base text-ink underline decoration-transparent underline-offset-[6px] transition-[text-decoration-color] duration-200 hover:decoration-ink'

/** Footer (FR-01 khối 8, FR-05): tên, tỉnh, SĐT/Zalo, Facebook, link Google Maps. */
export function SiteFooter() {
  return (
    <footer id="lien-he" className="border-t border-line bg-paper pt-12 pb-28 md:pt-16 md:pb-12">
      <div className="container-page">
        <div className="grid grid-cols-2 gap-x-6 gap-y-10 md:grid-cols-12 md:gap-8">
          <div className="col-span-2 md:col-span-12 lg:col-span-5">
            <Image
              src={site.logo.dark}
              alt={site.name}
              width={site.logo.width}
              height={site.logo.height}
              sizes="120px"
              className="h-14 w-auto md:h-16"
            />
            <p className="mt-6 max-w-[480px] text-base leading-[1.75] text-ink-soft">{nb(homeCopy.footer.body)}</p>
          </div>

          <div className="col-span-2 md:col-span-5 lg:col-span-3">
            <p className={heading}>Liên hệ</p>
            <ul className="grid">
              <li>
                <a href={site.links.tel} className={`${linkCls} tabular-nums`}>
                  Gọi {site.phoneDisplay}
                </a>
              </li>
              <li>
                <a href={site.links.zalo} target="_blank" rel="noopener noreferrer" className={`${linkCls} tabular-nums`}>
                  Zalo {site.phoneDisplay}
                </a>
              </li>
              <li>
                <a href={site.links.facebook} target="_blank" rel="noopener noreferrer" className={linkCls}>
                  facebook.com/seewedding.vn
                </a>
              </li>
            </ul>
          </div>

          <div className="md:col-span-3 lg:col-span-2">
            <p className={heading}>Địa chỉ</p>
            {/* [CẦN BỔ SUNG: địa chỉ chữ cụ thể] — hiện chỉ hiển thị tỉnh + link Google Maps */}
            <p className="flex min-h-11 items-center text-base text-ink">{site.address ?? site.province}</p>
            <a href={site.links.maps} target="_blank" rel="noopener noreferrer" className={`group ${linkCls}`}>
              Chỉ đường
              <ArrowUpRight
                width={16}
                height={16}
                className="transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
              />
            </a>
          </div>

          <nav aria-label="Liên kết cuối trang" className="md:col-span-4 lg:col-span-2">
            <p className={heading}>Khám phá</p>
            <ul className="grid">
              {navItems.map((n) => (
                <li key={n.href}>
                  <a href={n.href} className={linkCls}>
                    {n.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        </div>

        <p className="mt-12 border-t border-line pt-6 text-sm text-ink-mute md:mt-16">
          © 2026 {site.name}. Bảo lưu mọi quyền.
        </p>
      </div>
    </footer>
  )
}
