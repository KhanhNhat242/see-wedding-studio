/**
 * NGUỒN DỮ LIỆU DUY NHẤT về doanh nghiệp (xem docs/REQUIREMENTS.md mục 2, 5).
 * Không hard-code SĐT, link, tên dịch vụ ở nơi khác — luôn import từ file này.
 */

export const site = {
  name: 'See Wedding Studio',
  shortName: 'See',
  province: 'Bắc Giang',
  phone: '0348991992',
  phoneDisplay: '0348 991 992',
  links: {
    tel: 'tel:0348991992',
    zalo: 'https://zalo.me/0348991992',
    facebook: 'https://www.facebook.com/seewedding.vn',
    maps: 'https://maps.app.goo.gl/u81LjX5v3Mi7VqiD6',
  },
  // [CẦN BỔ SUNG: địa chỉ chữ cụ thể của studio — hiện chỉ có link Google Maps]
  address: null as string | null,
  // [CẦN BỔ SUNG: giờ mở cửa]
  openingHours: null as string | null,
  logo: {
    dark: '/images/brand/logo-den.png',
    light: '/images/brand/logo-trang.png',
    width: 836,
    height: 534,
  },
} as const

/** Ảnh minh hoạ cho thẻ dịch vụ — chỉ ảnh thật của studio đúng với dịch vụ; chưa có → null (thẻ trống trung tính) */
/** sizes: chỉ cần cho ảnh ngang bị cắt dọc (cần bản rộng hơn thẻ để không mờ) */
export type ServiceImage = { src: string; alt: string; position?: string; sizes?: string } | null

/** 6 dịch vụ — giữ NGUYÊN VĂN và ĐÚNG THỨ TỰ theo phiếu (REQUIREMENTS mục 5). */
export const services: readonly {
  id: 'studio' | 'ngoai-canh' | 'thue-vay' | 'makeup' | 'ngay-cuoi' | 'gia-dinh'
  name: string
  summary: string
  image: ServiceImage
}[] = [
  // summary: mô tả trung tính chính dịch vụ đó là gì — không giá, không số liệu, không cam kết
  {
    id: 'studio',
    name: 'Chụp ảnh cưới studio',
    summary: 'Chụp trong phòng chụp, theo các concept dựng sẵn của\u00A0studio.',
    image: {
      src: '/images/bo-suu-tap/studio-nen-toi/studio-nen-toi-04.jpg',
      alt: 'Cặp đôi chụp ảnh cưới trong studio nền tối, cô dâu cầm bó hoa trắng',
      position: '50% 30%',
    },
  },
  {
    id: 'ngoai-canh',
    name: 'Chụp ảnh cưới ngoại cảnh',
    summary: 'Chụp tại điểm du lịch, cảnh quan hai bạn yêu\u00A0thích.',
    // Ảnh ngoại cảnh duy nhất hiện có (dùng chung với hero, cắt dọc quanh cặp đôi)
    // [CẦN BỔ SUNG: thêm ảnh ngoại cảnh thật để không trùng ảnh hero — câu hỏi Q10]
    image: {
      src: '/images/hero/ngoai-canh-doi-co-panorama.jpg',
      alt: 'Cô dâu chú rể chụp ngoại cảnh trên đồi cỏ, voan cưới bay trong gió',
      position: '50% 45%',
      sizes: '1200px',
    },
  },
  {
    id: 'thue-vay',
    name: 'Cho thuê váy cưới',
    summary: 'Thuê riêng váy cưới, áo dài cưới — xem mẫu ở kho váy bên\u00A0dưới.',
    image: {
      src: '/images/vay-cuoi/ul221/ul221-02.jpg',
      alt: 'Cô dâu mặc váy cưới ren trắng khoác choàng, dáng xoè',
      position: '50% 30%',
    },
  },
  {
    id: 'makeup',
    name: 'Makeup cô dâu',
    summary: 'Trang điểm cô dâu cho buổi chụp hoặc ngày\u00A0cưới.',
    image: {
      src: '/images/vay-cuoi/ec022/ec022-04.jpg',
      alt: 'Cận gương mặt cô dâu đã trang điểm, cài hoa trắng trên tóc',
      position: '50% 20%',
    },
  },
  {
    id: 'ngay-cuoi',
    name: 'Ảnh ngày cưới',
    summary: 'Ghi lại lễ cưới và tiệc cưới trong ngày trọng\u00A0đại.',
    // Ảnh người dùng gửi 23/12/2026
    image: {
      src: '/images/dich-vu/ngay-cuoi-01.jpg',
      alt: 'Cô dâu váy cưới trắng cầm hoa lan, chú rể vest đen đứng cạnh bên khung hoa trắng',
      position: '50% 25%',
    },
  },
  {
    id: 'gia-dinh',
    name: 'Chụp ảnh gia đình',
    summary: 'Ảnh kỷ niệm cho cả nhà, từ ông bà đến các\u00A0con.',
    // Ảnh người dùng gửi 23/12/2026
    image: {
      src: '/images/dich-vu/gia-dinh-01.jpg',
      alt: 'Ảnh gia đình ba thế hệ tươi cười trên nền studio sáng',
      position: '50% 30%',
    },
  },
] as const

export type ServiceId = (typeof services)[number]['id']

/** Giá chưa có trong phiếu → luôn hiển thị câu này (REQUIREMENTS mục 5). */
export const priceNote = 'Liên hệ để nhận báo giá'

/**
 * Menu: trang chủ hiện là landing page một trang (xem nhật ký thay đổi 23/12/2026)
 * nên điều hướng bằng anchor. Khi có trang con, đổi href sang route tương ứng.
 */
export const navItems = [
  { label: 'Trang chủ', href: '#trang-chu' },
  { label: 'Bộ sưu tập', href: '#bo-suu-tap' },
  { label: 'Kho váy cưới', href: '#kho-vay-cuoi' },
  { label: 'Đặt lịch', href: '#dat-lich' },
  { label: 'Liên hệ', href: '#lien-he' },
] as const

/**
 * Nội dung chữ của trang chủ.
 * [CẦN BỔ SUNG: đoạn giới thiệu chính thức / USP từ khách] — các câu dưới đây
 * là câu chữ trung tính cho bản demo, không chứa số liệu hay cam kết.
 */
export const homeCopy = {
  hero: {
    // Hai vế tách dòng ở dấu phẩy — tránh ngắt giữa cụm "lưu giữ"
    title: ['Khoảnh khắc yêu thương,', 'lưu giữ trọn vẹn'],
    // \u00A0 giữ cụm từ ghép (cô dâu, nhẹ nhàng) không bị tách dòng
    lead: 'Ảnh cưới studio, ngoại cảnh, thuê váy và makeup cô\u00A0dâu — nhẹ\u00A0nhàng, tinh tế, đúng chất riêng hai bạn.',
  },
  intro: {
    title: 'Nhẹ nhàng trong từng khung hình',
    body: 'See Wedding Studio là studio ảnh cưới tại Bắc\u00A0Giang, đồng hành cùng các cặp đôi từ buổi chụp ảnh, chọn váy, makeup đến ngày\u00A0cưới — nhẹ\u00A0nhàng, chỉn\u00A0chu và đúng phong cách riêng.',
  },
  services: {
    title: 'Dịch vụ dành cho đôi mình',
    note: 'Mỗi dịch vụ đều đặt riêng được. Giá theo từng nhu cầu — liên hệ để nhận báo\u00A0giá.',
  },
  collections: {
    title: 'Mỗi concept, một câu chuyện',
    note: 'Năm concept chụp tại studio. Chọn một ảnh để xem trọn\u00A0bộ.',
  },
  dresses: {
    title: 'Váy cưới & áo dài cưới',
    note: 'Chọn mẫu bạn thích và gửi mã cho See để được tư vấn chi tiết về mẫu váy.',
  },
  cta: {
    title: 'Hẹn một buổi tư vấn cùng See Wedding',
    body: 'Chia sẻ ý tưởng của hai bạn, See gợi ý concept, váy cưới và lịch chụp phù hợp nhất.',
  },
  footer: {
    body: 'See Wedding Studio — studio ảnh cưới tại Bắc\u00A0Giang. Liên hệ qua điện thoại, Zalo hoặc Facebook để được tư vấn concept, váy cưới và lịch chụp phù hợp.',
  },
} as const
