/**
 * Chống "rớt 1 chữ" ở dòng cuối: nối các chữ cuối bằng khoảng trắng không ngắt
 * (U+00A0) để dòng cuối luôn có ít nhất `words` chữ. Dùng kèm CSS
 * `text-wrap: pretty / balance` (globals.css) cho trình duyệt hỗ trợ.
 */
export function nb(text: string, words = 2): string {
  const parts = text.trim().split(/[ \t\n]+/) // không tách tại \u00A0 có sẵn
  if (parts.length <= words) return parts.join('\u00A0')
  const head = parts.slice(0, parts.length - words)
  const tail = parts.slice(parts.length - words)
  // Không để dấu gạch ngang đứng đầu dòng
  return head.join(' ').replace(/ ([—–-]) /g, '\u00A0$1 ') + ' ' + tail.join('\u00A0')
}
