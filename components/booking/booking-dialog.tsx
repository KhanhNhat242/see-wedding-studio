'use client'

import { useEffect, useId, useRef, useState, type FormEvent } from 'react'
import { services, site, type ServiceId } from '@/lib/site-config'
import { btn, field } from '@/components/ui/button-styles'
import { Check, Close, Phone, ZaloBadge } from '@/components/ui/icons'
import type { BookingPrefill } from './booking-provider'

type Props = {
  open: boolean
  prefill: BookingPrefill
  /** YYYY-MM-DD — ngày nhỏ nhất được chọn */
  minDate?: string
  onClose: () => void
}

type Errors = Partial<Record<'name' | 'phone' | 'services' | 'date' | 'consent', string>>

const PHONE_RE = /^0\d{9}$/

function formatDate(iso: string) {
  const [y, m, d] = iso.split('-')
  return `${d}/${m}/${y}`
}

/**
 * Form đặt lịch (FR-04) — bản demo KHÔNG có backend (REQUIREMENTS FR-04, AGENTS.md mục 6):
 * kiểm tra hợp lệ rồi đưa khách sang Zalo / gọi điện, không giả vờ đã lưu dữ liệu.
 */
export function BookingDialog({ open, prefill, minDate, onClose }: Props) {
  const ref = useRef<HTMLDialogElement>(null)
  const uid = useId()
  const [name, setName] = useState('')
  const [phone, setPhone] = useState('')
  const [picked, setPicked] = useState<ServiceId[]>(prefill.services ?? [])
  const [date, setDate] = useState('')
  const [interest, setInterest] = useState(prefill.interest ?? '')
  const [note, setNote] = useState('')
  const [consent, setConsent] = useState(false)
  const [errors, setErrors] = useState<Errors>({})
  const [done, setDone] = useState(false)
  const [copied, setCopied] = useState(false)

  useEffect(() => {
    const el = ref.current
    if (!el) return
    if (open && !el.open) el.showModal()
    if (!open && el.open) el.close()
  }, [open])

  const toggle = (id: ServiceId) =>
    setPicked((p) => (p.includes(id) ? p.filter((x) => x !== id) : [...p, id]))

  const summary = () => {
    const lines = [
      `Xin chào ${site.name}, mình muốn đặt lịch tư vấn:`,
      `• Họ tên: ${name.trim()}`,
      `• SĐT: ${phone.replace(/\D/g, '')}`,
      `• Dịch vụ: ${services
        .filter((s) => picked.includes(s.id))
        .map((s) => s.name)
        .join(', ')}`,
    ]
    if (date) lines.push(`• Ngày dự kiến: ${formatDate(date)}`)
    if (interest.trim()) lines.push(`• Mẫu váy / concept: ${interest.trim()}`)
    if (note.trim()) lines.push(`• Ghi chú: ${note.trim()}`)
    return lines.join('\n')
  }

  const submit = (e: FormEvent) => {
    e.preventDefault()
    const next: Errors = {}
    if (!name.trim()) next.name = 'Vui lòng nhập họ tên.'
    const digits = phone.replace(/[\s.-]/g, '')
    if (!PHONE_RE.test(digits)) next.phone = 'Số điện thoại gồm 10 chữ số và bắt đầu bằng số 0.'
    if (picked.length === 0) next.services = 'Vui lòng chọn ít nhất một dịch vụ.'
    if (date && minDate && date < minDate) next.date = 'Vui lòng chọn ngày từ hôm nay trở đi.'
    if (!consent) next.consent = `Vui lòng đồng ý để ${site.name} liên hệ xác nhận lịch.`
    setErrors(next)
    if (Object.keys(next).length === 0) setDone(true)
  }

  const copyAndOpenZalo = async () => {
    try {
      await navigator.clipboard.writeText(summary())
      setCopied(true)
    } catch {
      setCopied(false)
    }
    window.open(site.links.zalo, '_blank', 'noopener,noreferrer')
  }

  const label = 'mb-2 block text-[15px] font-medium text-ink'
  /** Lỗi hiện ngay dưới ô (không chỉ báo ở đầu form), có ký hiệu ! để không chỉ dựa vào màu */
  const err = (id: string, msg?: string) =>
    msg ? (
      <p id={id} className="mt-2 flex items-start gap-2 text-sm font-medium text-ink">
        <span aria-hidden className="mt-px grid size-4 shrink-0 place-items-center rounded-full bg-ink text-[11px] leading-none text-paper">
          !
        </span>
        {msg}
      </p>
    ) : null
  const desc = (key: keyof Errors) => (errors[key] ? `${uid}-${key}-err` : undefined)

  return (
    <dialog
      ref={ref}
      onClose={onClose}
      onClick={(e) => e.target === ref.current && onClose()}
      aria-labelledby={`${uid}-title`}
      className="booking-dialog m-auto max-h-[calc(100svh-24px)] w-[calc(100vw-24px)] max-w-[640px] overflow-y-auto rounded-panel bg-paper p-0 text-ink"
    >
      <div className="relative px-6 py-8 md:px-10 md:py-11">
        <button
          type="button"
          onClick={onClose}
          aria-label="Đóng"
          className="absolute top-3 right-3 grid size-12 place-items-center rounded-control text-ink-soft transition-colors duration-200 hover:bg-mist hover:text-ink"
        >
          <Close />
        </button>

        {!done ? (
          <>
            <p className="text-sm text-ink-mute">Đặt lịch tư vấn</p>
            <h2 id={`${uid}-title`} className="mt-3 pr-10 font-serif text-[32px] leading-[1.1] font-medium md:text-[40px]">
              Hẹn gặp See Wedding
            </h2>
            <p className="mt-3 max-w-[30rem] text-base leading-relaxed text-ink-soft">
              Để lại thông tin, See sẽ liên hệ tư vấn concept và lịch&nbsp;chụp&nbsp;phù&nbsp;hợp.
            </p>

            <form onSubmit={submit} noValidate className="mt-8 grid gap-5">
              <div className="grid gap-5 md:grid-cols-2">
                <div>
                  <label htmlFor={`${uid}-name`} className={label}>
                    Họ tên *
                  </label>
                  <input
                    id={`${uid}-name`}
                    className={field}
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    autoComplete="name"
                    aria-invalid={!!errors.name}
                    aria-describedby={desc('name')}
                    placeholder="Nguyễn Văn A"
                  />
                  {err(`${uid}-name-err`, errors.name)}
                </div>
                <div>
                  <label htmlFor={`${uid}-phone`} className={label}>
                    Số điện thoại *
                  </label>
                  <input
                    id={`${uid}-phone`}
                    className={field}
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    inputMode="tel"
                    autoComplete="tel"
                    aria-invalid={!!errors.phone}
                    aria-describedby={desc('phone')}
                    placeholder="09xx xxx xxx"
                  />
                  {err(`${uid}-phone-err`, errors.phone)}
                </div>
              </div>

              <fieldset aria-describedby={desc('services')}>
                <legend className={label}>Dịch vụ * (chọn nhiều)</legend>
                <div className="flex flex-wrap gap-2">
                  {services.map((s) => {
                    const on = picked.includes(s.id)
                    return (
                      <button
                        key={s.id}
                        type="button"
                        aria-pressed={on}
                        onClick={() => toggle(s.id)}
                        className={`inline-flex h-11 items-center gap-2 rounded-control border px-4 text-[15px] transition-[background-color,color,border-color,transform] duration-200 active:scale-[0.97] ${
                          on
                            ? 'border-ink bg-ink font-semibold text-paper'
                            : 'border-field text-ink hover:border-ink'
                        }`}
                      >
                        {/* Đang chọn: dấu tích + chữ đậm — không chỉ đổi màu */}
                        {on && <Check width={16} height={16} strokeWidth={2.2} />}
                        {s.name}
                      </button>
                    )
                  })}
                </div>
                {err(`${uid}-services-err`, errors.services)}
              </fieldset>

              <div className="grid gap-5 md:grid-cols-2">
                <div>
                  <label htmlFor={`${uid}-date`} className={label}>
                    Ngày dự kiến
                  </label>
                  <input
                    id={`${uid}-date`}
                    type="date"
                    className={field}
                    value={date}
                    min={minDate}
                    onChange={(e) => setDate(e.target.value)}
                    aria-invalid={!!errors.date}
                    aria-describedby={desc('date')}
                  />
                  {err(`${uid}-date-err`, errors.date)}
                </div>
                <div>
                  <label htmlFor={`${uid}-interest`} className={label}>
                    Mẫu váy / concept
                  </label>
                  <input
                    id={`${uid}-interest`}
                    className={field}
                    value={interest}
                    onChange={(e) => setInterest(e.target.value)}
                    placeholder="Ví dụ: mẫu JJ020"
                  />
                </div>
              </div>

              <div>
                <label htmlFor={`${uid}-note`} className={label}>
                  Ghi chú
                </label>
                <textarea
                  id={`${uid}-note`}
                  rows={3}
                  className={`${field} h-auto resize-none py-3`}
                  value={note}
                  onChange={(e) => setNote(e.target.value)}
                  placeholder="Ý tưởng, số người, thời gian thuận tiện…"
                />
              </div>

              {/* Đồng ý liên hệ (bắt buộc) — cả dòng là vùng bấm ≥ 44px; ô tích: nền đen + dấu tích */}
              <div>
                <label htmlFor={`${uid}-consent`} className="flex min-h-11 cursor-pointer items-start gap-3 py-1">
                  <span className="relative mt-px grid size-6 shrink-0 place-items-center">
                    <input
                      id={`${uid}-consent`}
                      type="checkbox"
                      checked={consent}
                      onChange={(e) => {
                        setConsent(e.target.checked)
                        if (e.target.checked) setErrors((x) => ({ ...x, consent: undefined }))
                      }}
                      aria-invalid={!!errors.consent}
                      aria-describedby={desc('consent')}
                      className="peer size-6 cursor-pointer appearance-none rounded-control border border-field bg-paper transition-[background-color,border-color] duration-200 checked:border-ink checked:bg-ink hover:border-ink"
                    />
                    <Check
                      aria-hidden
                      width={16}
                      height={16}
                      strokeWidth={2.4}
                      className="pointer-events-none absolute text-paper opacity-0 transition-opacity duration-200 peer-checked:opacity-100"
                    />
                  </span>
                  <span className="text-base leading-normal text-ink-soft">
                    Tôi đồng ý để {site.name} liên hệ xác nhận lịch; thông tin được bảo&nbsp;mật. *
                  </span>
                </label>
                {err(`${uid}-consent-err`, errors.consent)}
              </div>

              <button type="submit" className={`${btn.primary} mt-2 w-full`}>
                Gửi thông tin
              </button>
            </form>
          </>
        ) : (
          <div className="lightbox-fade py-4" role="status">
            {/* Micro-interaction: trạng thái thành công rõ ràng (biểu tượng + chữ) */}
            <span className="grid size-12 place-items-center rounded-full border border-ink text-ink">
              <Check width={22} height={22} strokeWidth={1.8} />
            </span>
            <p className="mt-5 text-sm text-ink-mute">Thông tin đã sẵn sàng</p>
            <h2 id={`${uid}-title`} className="mt-3 pr-10 font-serif text-[32px] leading-[1.1] font-medium md:text-[40px]">
              Cảm ơn {name.trim().split(/\s+/).pop()}!
            </h2>
            <p className="mt-4 text-base leading-relaxed text-ink-soft">
              Gửi thông tin dưới đây cho See qua Zalo hoặc gọi trực tiếp để được xác nhận
              lịch&nbsp;hẹn&nbsp;sớm&nbsp;nhất.
            </p>
            <pre className="mt-6 rounded-control border border-line bg-mist p-4 font-sans text-[15px] leading-relaxed whitespace-pre-wrap text-ink">
              {summary()}
            </pre>
            <div className="mt-6 grid gap-3 sm:grid-cols-2">
              <button type="button" onClick={copyAndOpenZalo} className={btn.primary}>
                <ZaloBadge /> Sao chép &amp; mở Zalo
              </button>
              <a href={site.links.tel} className={btn.outline}>
                <Phone width={18} height={18} /> Gọi {site.phoneDisplay}
              </a>
            </div>
            {copied && (
              <p className="mt-3 text-[13px] text-ink-soft" role="status">
                Đã sao chép — dán vào khung chat Zalo để&nbsp;gửi&nbsp;cho&nbsp;See.
              </p>
            )}
          </div>
        )}
      </div>
    </dialog>
  )
}
