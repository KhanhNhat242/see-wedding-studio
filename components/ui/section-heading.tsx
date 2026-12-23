import type { ReactNode } from 'react'
import { nb } from '@/lib/text'

type Props = {
  title: string
  note?: string
  action?: ReactNode
  id?: string
}

/**
 * Tiêu đề section (Exaggerated Minimalism: serif nét mảnh cỡ lớn, letter-spacing 0 để dấu tiếng Việt không chồng).
 * Không dùng nhãn đánh số "01 —— …" phía trên: tiêu đề tự đứng được, nhãn chỉ lặp lại nội dung.
 * Mô tả căn trái, nằm cột phải ở desktop. Khoảng cách tới nội dung: 40px mobile / 56px desktop.
 */
export function SectionHeading({ title, note, action, id }: Props) {
  return (
    <div data-reveal="up" className="mb-10 grid gap-5 md:mb-14 lg:grid-cols-12 lg:items-end lg:gap-8">
      <h2
        id={id}
        className="font-serif text-[clamp(2.5rem,1.4rem+3.4vw,5.25rem)] leading-[1.04] font-light tracking-normal text-ink lg:col-span-7"
      >
        {nb(title)}
      </h2>
      {(note || action) && (
        <div className="flex flex-col items-start gap-5 lg:col-span-4 lg:col-start-9 lg:pb-2">
          {note && <p className="max-w-[440px] text-base leading-[1.75] text-ink-soft">{nb(note)}</p>}
          {action}
        </div>
      )}
    </div>
  )
}
