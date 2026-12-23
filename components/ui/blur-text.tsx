import type { CSSProperties } from 'react'

type Props = {
  text: string
  /** Thứ tự của từ đầu tiên — để nhiều đoạn nối tiếp nhau (vd. 2 vế tiêu đề) chạy liền nhịp */
  startIndex?: number
  /** Độ trễ trước từ đầu tiên (ms) */
  baseDelay?: number
  /** Khoảng lệch giữa hai từ liên tiếp (ms) */
  step?: number
}

/**
 * Chữ hiện từng từ: mờ → rõ, trượt từ trên xuống (theo BlurText của React Bits: effect "blur",
 * animateBy "words", direction "top", blur 10, distance 50, stepDuration 0.35 × 2 bước).
 * Viết lại bằng CSS thuần (keyframes `.blur-word` trong globals.css): Server Component, không cần JS,
 * không cài thư viện `motion`; chạy MỘT lần khi tải trang; tắt khi prefers-reduced-motion.
 * CHỈ dùng cho tiêu đề hero (ngoại lệ ghi tại AGENTS.md mục 3).
 *
 * Giữ nguyên khoảng trắng không ngắt (U+00A0, từ `nb()`): các từ nối bằng U+00A0 nằm chung một
 * cụm không xuống dòng, nhưng mỗi từ vẫn hiện riêng nhịp.
 */
export function BlurText({ text, startIndex = 0, baseDelay = 200, step = 200 }: Props) {
  let i = startIndex
  const groups = text.split(' ').filter(Boolean)
  return groups.map((group, g) => {
    const words = group.split('\u00A0')
    return (
      <span key={g}>
        {g > 0 && ' '}
        <span className={words.length > 1 ? 'whitespace-nowrap' : undefined}>
          {words.map((w, k) => (
            <span key={k}>
              {k > 0 && '\u00A0'}
              <span className="blur-word" style={{ '--d': `${baseDelay + step * i++}ms` } as CSSProperties}>
                {w}
              </span>
            </span>
          ))}
        </span>
      </span>
    )
  })
}

/** Số từ trong một đoạn — để tính `startIndex` cho đoạn kế tiếp */
export const wordCount = (text: string) => text.split(/[ \u00A0]+/).filter(Boolean).length
