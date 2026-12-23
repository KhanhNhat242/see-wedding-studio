'use client'

import type { ComponentProps } from 'react'
import { useBooking, type BookingPrefill } from './booking-provider'

type Props = Omit<ComponentProps<'button'>, 'onClick' | 'type'> & {
  prefill?: BookingPrefill
  /** Gọi sau khi mở form (vd. đóng menu mobile) */
  onOpened?: () => void
}

/** Nút mở form đặt lịch (FR-04), có thể điền sẵn dịch vụ / mẫu váy. */
export function BookingButton({ prefill, onOpened, children, ...rest }: Props) {
  const { openBooking } = useBooking()
  return (
    <button type="button" onClick={() => {
        openBooking(prefill)
        onOpened?.()
      }} {...rest}>
      {children}
    </button>
  )
}
