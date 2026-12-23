import type { Metadata, Viewport } from 'next'
import { Be_Vietnam_Pro, Cormorant_Garamond, Dancing_Script } from 'next/font/google'
import './globals.css'
import { AntdRegistry } from '@ant-design/nextjs-registry'
import { Suspense } from 'react'
import { site } from '@/lib/site-config'

const serif = Cormorant_Garamond({
  variable: '--font-cormorant',
  subsets: ['latin', 'vietnamese'],
  weight: ['300', '400', '500', '600'],
  style: ['normal', 'italic'],
  display: 'swap',
})

const sans = Be_Vietnam_Pro({
  variable: '--font-be-vietnam',
  subsets: ['latin', 'vietnamese'],
  weight: ['300', '400', '500', '600'],
  display: 'swap',
})

// Chữ viết tay — chỉ cho ghi chú ảnh ở khối giới thiệu
const hand = Dancing_Script({
  variable: '--font-dancing',
  subsets: ['latin', 'vietnamese'],
  weight: ['400', '500'],
  display: 'swap',
})

export const metadata: Metadata = {
  title: `${site.name} — Studio ảnh cưới tại ${site.province}`,
  description:
    'See Wedding Studio tại Bắc Giang: chụp ảnh cưới studio, ngoại cảnh, cho thuê váy cưới, makeup cô dâu, ảnh ngày cưới và chụp ảnh gia đình.',
  openGraph: {
    title: `${site.name} — Studio ảnh cưới tại ${site.province}`,
    description: 'Chụp ảnh cưới studio, ngoại cảnh, cho thuê váy cưới và makeup cô dâu tại Bắc Giang.',
    locale: 'vi_VN',
    type: 'website',
    images: ['/images/hero/ao-dai-sen-01.jpg'],
  },
}

export const viewport: Viewport = {
  themeColor: '#ffffff',
}

export default function RootLayout({ children }: LayoutProps<'/'>) {
  return (
    <html lang="vi" className={`${serif.variable} ${sans.variable} ${hand.variable} h-full antialiased`}>
      <body className="flex min-h-full flex-col">
        <Suspense fallback={null}>
          <AntdRegistry>{children}</AntdRegistry>
        </Suspense>
      </body>
    </html>
  )
}
