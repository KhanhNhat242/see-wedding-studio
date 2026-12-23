/**
 * Bộ sưu tập concept (FR-02). Ảnh lấy từ thư mục Drive của khách
 * (bản gốc: public/images/library). Tên concept đặt theo nội dung ảnh.
 * [CẦN BỔ SUNG: tên concept chính thức nếu khách có]
 */

export type CollectionPhoto = { src: string; alt: string }

export type Collection = {
  id: string
  name: string
  /**
   * Ảnh hiện trong cụm ảnh trên trang chủ (chỉ số trong photos), ảnh đầu = ô lớn nhất.
   * Bỏ các ảnh đã dùng ở section khác (giới thiệu, dịch vụ, CTA) — vẫn xem được trong lightbox.
   */
  mosaic: number[]
  photos: CollectionPhoto[]
}

const build = (id: string, count: number, alt: string): CollectionPhoto[] =>
  Array.from({ length: count }, (_, i) => ({
    src: `/images/bo-suu-tap/${id}/${id}-${String(i + 1).padStart(2, '0')}.jpg`,
    alt: `${alt} — ảnh ${i + 1}`,
  }))

export const collections: Collection[] = [
  {
    id: 'ao-dai-sen',
    mosaic: [1, 0, 4, 5, 6, 2, 7], // bỏ 04 (giới thiệu)
    name: 'Áo dài & hoa sen',
    photos: build('ao-dai-sen', 8, 'Cặp đôi mặc áo dài xanh bên hoa sen trắng'),
  },
  {
    id: 'do-ruou-vang',
    mosaic: [0, 1, 3, 6, 5, 4, 7], // bỏ 03 (giới thiệu)
    name: 'Đỏ rượu vang',
    photos: build('do-ruou-vang', 8, 'Cặp đôi chụp ảnh cưới trên nền đỏ rượu vang'),
  },
  {
    id: 'studio-nen-toi',
    mosaic: [1, 2, 4, 5], // bỏ 01 (CTA), 04 (dịch vụ)
    name: 'Studio nền tối',
    photos: build('studio-nen-toi', 6, 'Ảnh cưới studio trên nền tối'),
  },
  {
    id: 'trang-tinh-khoi',
    mosaic: [1, 0, 2, 3, 4], // bỏ 06 (giới thiệu)
    name: 'Trắng tinh khôi',
    photos: build('trang-tinh-khoi', 6, 'Cặp đôi chụp ảnh cưới trên nền trắng với hoa trắng'),
  },
  {
    id: 'tiec-nang-ly',
    mosaic: [0, 1, 2],
    name: 'Tiệc nâng ly',
    photos: build('tiec-nang-ly', 3, 'Cặp đôi nâng ly bên rèm đỏ'),
  },
]
