/**
 * Bộ sưu tập concept (FR-02). Ảnh lấy từ thư mục Drive của khách
 * (bản gốc: public/images/library). Tên concept đặt theo nội dung ảnh.
 * [CẦN BỔ SUNG: tên concept chính thức nếu khách có]
 */

export type CollectionPhoto = { src: string; alt: string }

export type Collection = {
  id: string
  name: string
  /** Ảnh bìa trên trang chủ (chỉ số trong photos) — chọn để không trùng ảnh hero/giới thiệu/CTA */
  cover: number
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
    cover: 1,
    name: 'Áo dài & hoa sen',
    photos: build('ao-dai-sen', 8, 'Cặp đôi mặc áo dài xanh bên hoa sen trắng'),
  },
  {
    id: 'do-ruou-vang',
    cover: 1,
    name: 'Đỏ rượu vang',
    photos: build('do-ruou-vang', 8, 'Cặp đôi chụp ảnh cưới trên nền đỏ rượu vang'),
  },
  {
    id: 'studio-nen-toi',
    cover: 1,
    name: 'Studio nền tối',
    photos: build('studio-nen-toi', 6, 'Ảnh cưới studio trên nền tối'),
  },
  {
    id: 'trang-tinh-khoi',
    cover: 2,
    name: 'Trắng tinh khôi',
    photos: build('trang-tinh-khoi', 6, 'Cặp đôi chụp ảnh cưới trên nền trắng với hoa trắng'),
  },
  {
    id: 'tiec-nang-ly',
    cover: 0,
    name: 'Tiệc nâng ly',
    photos: build('tiec-nang-ly', 3, 'Cặp đôi nâng ly bên rèm đỏ'),
  },
]
