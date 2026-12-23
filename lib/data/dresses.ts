/**
 * Kho váy cưới (FR-03). Mã mẫu đọc từ nhãn góc ảnh trong thư mục Drive.
 * Mẫu ZZ108 có watermark thương hiệu khác trên ảnh → tạm không dùng.
 * [CẦN BỔ SUNG: tên chính thức của từng mẫu — tên dưới đây mô tả theo ảnh]
 */

export type Dress = {
  code: string
  name: string
  type: 'Áo dài cưới' | 'Váy cưới'
  images: string[]
}

const imgs = (code: string, count: number) =>
  Array.from(
    { length: count },
    (_, i) => `/images/vay-cuoi/${code.toLowerCase()}/${code.toLowerCase()}-${String(i + 1).padStart(2, '0')}.jpg`,
  )

export const dresses: Dress[] = [
  // Ảnh 01 là ảnh cận hoạ tiết (không thấy mặt) → đưa xuống cuối, ảnh 02 toàn thân làm bìa
  { code: 'JJ020', name: 'Áo dài trắng thêu sen', type: 'Áo dài cưới', images: [...imgs('JJ020', 4).slice(1), imgs('JJ020', 4)[0]] },
  { code: 'EC022', name: 'Áo dài voan hồng phấn', type: 'Áo dài cưới', images: imgs('EC022', 6) },
  { code: 'EC021', name: 'Áo dài voan xanh ngọc', type: 'Áo dài cưới', images: imgs('EC021', 5) },
  { code: 'UL221', name: 'Váy ren khoác choàng', type: 'Váy cưới', images: imgs('UL221', 4) },
  { code: 'IC051', name: 'Váy ren dáng ngắn', type: 'Váy cưới', images: imgs('IC051', 4) },
]
