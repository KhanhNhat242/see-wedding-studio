/**
 * Kiểu nút dùng chung — Minimalist Monochrome đã làm mềm:
 * bo góc 6px (--radius-control), transition 200–300ms (không đổi trạng thái tức thì),
 * không đổ bóng, chỉ trắng/đen. Micro-interactions: nhấn → co nhẹ 0.98.
 * Accessible: cao ≥ 48px (touch target ≥ 44px), focus ring 3px đặt ở globals.css.
 */
const base =
  'inline-flex items-center justify-center gap-2.5 whitespace-nowrap rounded-control px-6 text-[15px] font-medium transition-[background-color,color,border-color,transform] duration-200 ease-out active:scale-[0.98] disabled:pointer-events-none disabled:opacity-50'

export const btn = {
  /** Nền đen, chữ trắng — trên nền sáng */
  primary: `${base} h-12 bg-ink text-paper hover:bg-ink-soft`,
  /** Viền đen — trên nền sáng */
  outline: `${base} h-12 border border-ink text-ink hover:bg-ink hover:text-paper`,
  /** Nền trắng, chữ đen — trên nền đen */
  inverse: `${base} h-12 bg-paper text-ink hover:bg-line`,
  /** Viền trắng — trên nền đen */
  outlineInverse: `${base} h-12 border border-paper text-paper hover:bg-paper hover:text-ink`,
  /** Nút trên header (vẫn ≥ 44px) */
  small: `${base} h-11 px-5 bg-ink text-paper hover:bg-ink-soft`,
  /** Nút trên header khi header nằm trên ảnh hero */
  smallInverse: `${base} h-11 px-5 bg-paper text-ink hover:bg-line`,
}

/** Liên kết chữ có gạch chân mảnh */
export const textLink =
  'group inline-flex min-h-11 items-center gap-2 text-[15px] font-medium text-ink underline decoration-ink/30 underline-offset-[6px] transition-[text-decoration-color] duration-200 hover:decoration-ink'

/** Liên kết chữ trên nền đen */
export const textLinkInverse =
  'group inline-flex min-h-11 items-center gap-2 text-[15px] font-medium text-paper underline decoration-paper/40 underline-offset-[6px] transition-[text-decoration-color] duration-200 hover:decoration-paper'

/** Ô nhập liệu form — viền #737373 (đạt 3:1), KHÔNG dùng #E5E5E5 */
export const field =
  'h-12 w-full rounded-control border border-field bg-paper px-4 text-base text-ink outline-none transition-colors duration-200 placeholder:text-ink-mute hover:border-ink focus:border-ink aria-[invalid=true]:border-ink aria-[invalid=true]:border-2'
