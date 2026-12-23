'use client'

import { createContext, useCallback, useContext, useState, type ReactNode } from 'react'
import type { ServiceId } from '@/lib/site-config'
import { BookingDialog } from './booking-dialog'

function todayISO() {
  const d = new Date()
  d.setMinutes(d.getMinutes() - d.getTimezoneOffset())
  return d.toISOString().slice(0, 10)
}

export type BookingPrefill = {
  services?: ServiceId[]
  interest?: string
}

type BookingContextValue = {
  openBooking: (prefill?: BookingPrefill) => void
}

const BookingContext = createContext<BookingContextValue | null>(null)

export function useBooking() {
  const ctx = useContext(BookingContext)
  if (!ctx) throw new Error('useBooking phải nằm trong <BookingProvider>')
  return ctx
}

export function BookingProvider({ children }: { children: ReactNode }) {
  const [state, setState] = useState<{ open: boolean; prefill: BookingPrefill; key: number; today?: string }>({
    open: false,
    prefill: {},
    key: 0,
  })

  // "Hôm nay" tính lúc khách bấm mở form (ở trình duyệt) → chặn chọn ngày quá khứ đúng giờ địa phương
  const openBooking = useCallback((prefill: BookingPrefill = {}) => {
    setState((s) => ({ open: true, prefill, key: s.key + 1, today: todayISO() }))
  }, [])

  const close = useCallback(() => setState((s) => ({ ...s, open: false })), [])

  return (
    <BookingContext.Provider value={{ openBooking }}>
      {children}
      {/* key mới mỗi lần mở → form luôn được điền lại theo prefill */}
      <BookingDialog key={state.key} open={state.open} prefill={state.prefill} minDate={state.today} onClose={close} />
    </BookingContext.Provider>
  )
}
