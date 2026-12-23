# TÀI LIỆU YÊU CẦU — WEBSITE DEMO "SEE WEDDING STUDIO"

> Nguồn: **Phiếu DEV 119 – See Wedding Studio** (file `see-wedding-studio.pdf`, 3 trang, sale ghi).
> Đây là **nguồn sự thật duy nhất (single source of truth)** về phạm vi dự án.
> Mọi thay đổi phạm vi phải ghi vào mục [10. Nhật ký thay đổi yêu cầu](#10-nhật-ký-thay-đổi-yêu-cầu) **trước** khi code.

Quy ước đánh dấu trong tài liệu này:

- ✅ **Có trong phiếu** — thông tin sale đã ghi, phải tuân theo nguyên văn.
- ⚠️ **Phiếu để trống** — chưa có dữ liệu, KHÔNG được tự bịa; dùng placeholder `[CẦN BỔ SUNG: ...]` hoặc hỏi sale.
- 💡 **Diễn giải của dev** — suy luận hợp lý từ phiếu, có thể điều chỉnh khi có phản hồi.

---

## 1. Thông tin phiếu (quản lý nội bộ)

| Trường | Giá trị | Ghi chú |
|---|---|---|
| Số phiếu / STT | **119** | ✅ |
| Dev phụ trách | _(trống — dev chọn)_ | Ô vàng, dev điền |
| Trạng thái demo | _(trống — dev chọn)_ | Ô vàng, dev điền |
| Link demo | _(trống — dev dán link)_ | Ô vàng, dev điền |
| Trạng thái gửi sale | _(trống — dev chọn)_ | Ô vàng, dev điền. Chọn **"Xong - chờ sale gửi"** thì phiếu tự đóng |
| Ngày giao hồ sơ | **18/12/2026** | ✅ |
| Sale phụ trách | **Xuân Triết** | ✅ |
| Mã DN (file sale) | **DN0083** | ✅ |
| Ưu tiên (GĐ chọn) | _(trống)_ | ⚠️ |
| Hạn giao demo | _(trống)_ | ⚠️ Phiếu ghi nhắc: **"SALE GHI HẠN"** → cần hỏi sale Xuân Triết hạn giao |
| Ngày gửi khách | _(trống)_ | Điền sau khi gửi |
| Phản hồi của khách | _(trống)_ | Điền sau khi khách xem |
| Khách đồng ý xem demo? (*) | _(trống)_ | ⚠️ Trường bắt buộc nhưng sale chưa điền → cần xác nhận |

**Việc dev phải làm khi xong demo:** điền đủ 3 ô vàng (Dev phụ trách, Trạng thái demo, Link demo) và chọn trạng thái gửi sale = "Xong - chờ sale gửi".

---

## 2. Thông tin doanh nghiệp (dữ liệu hiển thị trên web)

| Trường | Giá trị | Trạng thái |
|---|---|---|
| Tên doanh nghiệp | **See Wedding Studio** | ✅ |
| Ngành | **Studio** (ảnh cưới) | ✅ |
| Tỉnh / TP | **Bắc Giang** | ✅ |
| Người liên hệ | _(trống)_ | ⚠️ Không hiển thị tên người |
| SĐT / Zalo | **0348991992** (hiển thị: `0348 991 992`) | ✅ |
| Facebook Page | https://www.facebook.com/seewedding.vn | ✅ |
| Google Maps | https://maps.app.goo.gl/u81LjX5v3Mi7VqiD6 | ✅ (địa chỉ chữ cụ thể chưa có → ⚠️ lấy từ Maps hoặc hỏi sale) |
| Website hiện tại | _(không có)_ | ⚠️ |
| Logo (Drive) | https://drive.google.com/drive/folders/1J54nOm0ofNBvA5su6ZyMicv_QRJl7CRo?usp=drive_link | ✅ |
| Ảnh / tư liệu (Drive) | https://drive.google.com/drive/folders/1PnqFBO8JN0Lv2MC6miyjfUCK5QaSjWyw?usp=drive_link | ✅ |
| Điểm mạnh / USP | _(trống)_ | ⚠️ Không bịa USP cụ thể (số năm, giải thưởng, số cặp đôi…) |
| Website tham khảo khách thích | _(trống)_ | ⚠️ |
| Nội dung sẵn có (giới thiệu, bảng giá, giờ mở cửa…) | _(trống)_ | ⚠️ Không có bảng giá, không có giờ mở cửa |
| Lưu ý / điều cần tránh | _(trống)_ | ⚠️ |

Liên kết hành động chuẩn (dùng thống nhất toàn site):

- Gọi điện: `tel:0348991992`
- Zalo: `https://zalo.me/0348991992`
- Facebook: `https://www.facebook.com/seewedding.vn`
- Chỉ đường: `https://maps.app.goo.gl/u81LjX5v3Mi7VqiD6`

---

## 3. Mục tiêu website

- ✅ **Giới thiệu công ty / dịch vụ.**
- 💡 Hệ quả: đây là website giới thiệu (brochure) + thu lead (đặt lịch, liên hệ). **Không** phải web bán hàng — không giỏ hàng, không thanh toán, không tài khoản người dùng.

## 4. Khách hàng mục tiêu ✅

1. Các cặp đôi sắp cưới.
2. Cặp đôi muốn chụp ngoại cảnh ở các điểm du lịch.
3. Cô dâu chỉ cần dịch vụ lẻ như makeup ngày cưới hoặc thuê váy.

💡 Hệ quả thiết kế: dịch vụ lẻ (makeup, thuê váy) phải được trình bày ngang hàng, đặt lịch được riêng — không ép khách mua trọn gói.

## 5. Sản phẩm / dịch vụ chính ✅

Phiếu ghi "3–5 mục" nhưng sale liệt kê **6 mục** → hiển thị **đủ cả 6**, đúng tên và đúng thứ tự:

| # | Mã | Tên dịch vụ (nguyên văn) |
|---|---|---|
| 1 | `studio` | Chụp ảnh cưới studio |
| 2 | `ngoai-canh` | Chụp ảnh cưới ngoại cảnh |
| 3 | `thue-vay` | Cho thuê váy cưới |
| 4 | `makeup` | Makeup cô dâu |
| 5 | `ngay-cuoi` | Ảnh ngày cưới |
| 6 | `gia-dinh` | Chụp ảnh gia đình |

Giá dịch vụ: ⚠️ **không có** → hiển thị "Liên hệ để nhận báo giá", không tự đặt giá.

## 6. Phong cách & nhận diện ✅

- **Màu chủ đạo: Trắng, đen.**
- **Phong cách: tối giản, nhẹ nhàng.**
- **Ngôn ngữ: Tiếng Việt** (chỉ một ngôn ngữ, không cần đa ngôn ngữ).

💡 Diễn giải thành quy tắc thiết kế:

| Hạng mục | Quy định |
|---|---|
| Nền | Trắng `#FFFFFF` (có thể dùng off-white rất nhạt cho phân khối, ví dụ `#FAFAFA`) |
| Chữ / nhấn | Đen `#0A0A0A`; xám trung tính cho chữ phụ (`#525252`, `#737373`) |
| Viền / đường kẻ | Xám trung tính rất nhạt (`#E5E5E5`) |
| Màu nhấn khác | **Không dùng** màu có sắc độ (vàng gold, hồng, be…) trừ khi khách yêu cầu. Màu sắc trên trang đến từ **ảnh** |
| Dark mode | **Không** tự đổi sang nền đen theo hệ thống — giữ đúng nhận diện trắng/đen |
| Typography | Font hỗ trợ **đầy đủ tiếng Việt** (subset `vietnamese`). Gợi ý: 1 font serif thanh lịch cho tiêu đề + 1 font sans cho nội dung |
| Bố cục | Nhiều khoảng trắng, ảnh lớn, ít chữ, ít hiệu ứng; animation nhẹ, tôn trọng `prefers-reduced-motion` |
| Logo | Dùng logo thật từ Drive; trước khi có thì dùng `public/images/temp-logo.png` |

### 6.1 Hệ style (chốt 23/12/2026)

| Mức | Style | Phạm vi áp dụng | Ghi chú |
|---|---|---|---|
| Chính | **Minimalist Monochrome** | Khung toàn site, form đặt lịch, kho váy | Đã **làm mềm**: bo góc 6px cho nút/ô nhập (`--radius-control`), 8px cho khung/thẻ (`--radius-panel`), 4px cho ảnh (`--radius-media`); transition 200–300ms; **không đổ bóng** |
| Chính (giới hạn) | **Exaggerated Minimalism** | CHỈ Hero và tiêu đề section | Serif nét mảnh (Cormorant 300), cỡ lớn, `letter-spacing ≥ 0` để dấu tiếng Việt không chồng. **Cấm** dùng cho form, catalog |
| Theo trang | **Editorial Grid / Magazine** | CHỈ Bộ sưu tập concept (FR-02) | Thanh tab theo concept + cụm ảnh dạng cột so le (desktop 4 cột, mobile 2 cột; cột giữa 2 ảnh, mỗi cột lệch độ cao — theo ảnh mẫu 23/12/2026) |
| Bổ trợ | **Hero-Centric** | CHỈ màn hình đầu | Ảnh lớn + 1 câu + nút Đặt lịch; **không** glow/pulse/hiệu ứng lặp |
| Bổ trợ | **Micro-interactions** | Bộ lọc concept, lightbox, điền sẵn dịch vụ/mã váy, chip dịch vụ, chặn ngày quá khứ, trạng thái thành công, nút nổi | Chip đang chọn phải có **dấu tích + chữ đậm**, không chỉ đổi màu; nhấn → co 0.97–0.98 |
| Nền tảng | **Accessible & Ethical** | Toàn site | Label cho mọi ô, lỗi ngay dưới ô (`aria-describedby`), focus ring 3px, touch target ≥ 44px, chữ nội dung ≥ 16px, skip link, reduced motion |

**Tránh:** Soft UI Evolution (palette pastel), Swiss Modernism/Minimalism & Swiss, Dark Mode OLED, Vintage Analog (grain/sepia), Parallax Storytelling (kém trên mobile), Social Proof-Focused (không có testimonial thật), Bento cho khối dịch vụ.

**Khối 6 dịch vụ:** carousel xếp tầng (coverflow) theo ảnh mẫu người dùng gửi 23/12/2026 — thẻ giữa lớn, hai bên nhỏ dần; đúng thứ tự mục 5; **gắn với thanh cuộn**: section được ghim, cuộn trong section chuyển lần lượt dịch vụ 1 → 6 rồi mới cuộn tiếp trang; mũi tên, chấm, vuốt, phím ←/→ cũng cuộn tới đúng vị trí; không tự chạy theo thời gian. Bên dưới là tên + một câu mô tả trung tính (không giá/số liệu) + liên kết "Đặt lịch" tự chọn sẵn dịch vụ đang xem. Ảnh thẻ chỉ dùng ảnh thật đúng dịch vụ (`services[].image` trong `lib/site-config.ts`); dịch vụ nào chưa có ảnh → thẻ chữ nền đen "Ảnh mẫu đang cập nhật". Câu "Liên hệ để nhận báo giá" nói một lần ở mô tả khối.

### 6.2 Quy tắc tương phản thang xám

| Token | Mã | Dùng cho | Tương phản |
|---|---|---|---|
| `ink` | `#0A0A0A` | Chữ chính, nút chính | 19.80 (trắng) / 18.97 (#FAFAFA) |
| `ink-soft` | `#525252` | Chữ phụ, đoạn văn | 7.81 / 7.49 |
| `ink-mute` | `#737373` | **Chỉ caption ngắn**, không cho đoạn văn dài | 4.74 / 4.54 |
| `field` | `#737373` | **Viền ô nhập & chip** của form | ≥ 3:1 trên cả hai nền |
| `line` | `#E5E5E5` | **Chỉ đường kẻ trang trí** — cấm làm viền control | 1.26 |
| `mist` | `#FAFAFA` | Nền xen kẽ — gần trùng trắng (1.04) nên phân khối bằng khoảng cách + đường kẻ | — |
| `on-dark-soft` | `#A3A3A3` | Chữ phụ trên nền đen (không dùng #737373 = 4.18) | 7.85 |



Phiếu liệt kê đúng 5 hạng mục. Mỗi hạng mục có mã yêu cầu để truy vết:

### FR-01 — Trang chủ (`/`)
💡 Các khối gợi ý (theo thứ tự):
1. Header: logo, menu (Trang chủ · Bộ sưu tập · Kho váy cưới · Đặt lịch · Liên hệ), nút CTA "Đặt lịch".
2. Hero: ảnh lớn từ Drive + tên studio + câu giới thiệu ngắn + CTA.
3. Giới thiệu ngắn về studio (nội dung chưa có → placeholder đánh dấu `[CẦN BỔ SUNG]`, câu chữ trung tính, không bịa số liệu).
4. **Dịch vụ**: đủ 6 dịch vụ ở mục 5.
5. Trích đoạn Bộ sưu tập concept → link sang FR-02.
6. Trích đoạn Kho váy cưới → link sang FR-03.
7. CTA đặt lịch → FR-04.
8. Footer: tên, Bắc Giang, SĐT/Zalo, Facebook, link Google Maps.

### FR-02 — Bộ sưu tập concept (`/bo-suu-tap`)
- Lưới các concept/album ảnh (studio, ngoại cảnh, ngày cưới, gia đình…).
- Lọc theo loại concept (💡).
- Xem ảnh lớn (lightbox) khi bấm.
- Ảnh **chỉ lấy từ thư mục Drive của khách**.

### FR-03 — Kho váy cưới (`/kho-vay-cuoi`)
- Lưới mẫu váy: ảnh, tên/mã mẫu (💡).
- Không có giá → nút "Hỏi thuê mẫu này" dẫn tới form đặt lịch (chọn sẵn dịch vụ "Cho thuê váy cưới" + ghi mã váy) hoặc Zalo.
- Xem ảnh lớn khi bấm.

### FR-04 — Form đặt lịch (`/dat-lich`)
💡 Trường đề xuất:
| Trường | Bắt buộc | Ghi chú |
|---|---|---|
| Họ tên | Có | |
| Số điện thoại | Có | Validate số điện thoại Việt Nam (10 số, bắt đầu bằng 0) |
| Dịch vụ quan tâm | Có | Chọn 1 hoặc nhiều trong 6 dịch vụ mục 5 |
| Ngày dự kiến | Không | Không cho chọn ngày trong quá khứ |
| Mẫu váy / concept quan tâm | Không | Tự điền khi đi từ FR-02/FR-03 |
| Ghi chú | Không | |
| Đồng ý liên hệ | Có | Ô tích: "Tôi đồng ý để See Wedding Studio liên hệ xác nhận lịch; thông tin được bảo mật." — chưa tích thì không gửi được |

- Bản demo: **chưa có backend** (phiếu không yêu cầu). Gửi form → kiểm tra hợp lệ → hiển thị thông báo thành công **kèm nút Zalo/Gọi** để khách liên hệ ngay. Không giả vờ đã lưu dữ liệu ở đâu đó.
- Kết nối gửi thật (email/Google Sheet/Zalo OA…) chỉ làm khi có yêu cầu bổ sung.

### FR-05 — Liên hệ (`/lien-he`)
- SĐT/Zalo (bấm gọi, bấm mở Zalo), Facebook, địa chỉ (⚠️ chưa có địa chỉ chữ), bản đồ Google Maps (nhúng hoặc nút "Chỉ đường").
- Giờ mở cửa: ⚠️ chưa có → không hiển thị hoặc placeholder đánh dấu.

### Thành phần dùng chung
- **FR-06 — Nút liên hệ nổi** (💡): nút Gọi + Zalo cố định góc màn hình trên mobile.
- **FR-07 — SEO cơ bản**: `<html lang="vi">`, title/description tiếng Việt cho từng trang, Open Graph với logo/ảnh studio.

### Ngoài phạm vi (KHÔNG làm nếu chưa có yêu cầu mới)
Giỏ hàng, thanh toán, đăng nhập/tài khoản, trang quản trị, blog, bảng giá, đa ngôn ngữ, đánh giá/testimonial bịa, chatbot.

## 8. Yêu cầu phi chức năng

- **NFR-01 Responsive, mobile-first**: hiển thị tốt từ 360px → desktop. Phần lớn khách xem từ Facebook/Zalo trên điện thoại.
- **NFR-02 Hiệu năng**: ảnh qua `next/image`, đúng kích thước, lazy-load; ảnh hero ưu tiên tải.
- **NFR-03 Truy cập (a11y)**: `alt` tiếng Việt có nghĩa cho ảnh, tương phản đủ, điều hướng được bằng bàn phím, label cho mọi ô form.
- **NFR-04 Tiếng Việt chuẩn**: có dấu đầy đủ, không lỗi chính tả, không lẫn tiếng Anh trên giao diện (trừ tên riêng).
- **NFR-05 Tính trung thực của nội dung**: không bịa giá, địa chỉ, giờ mở cửa, số liệu, giải thưởng, đánh giá khách hàng.

## 9. Việc còn thiếu / cần hỏi sale (Xuân Triết)

| # | Câu hỏi | Ảnh hưởng |
|---|---|---|
| Q1 | Hạn giao demo? (phiếu nhắc "SALE GHI HẠN") | Lịch làm |
| Q2 | Khách đã đồng ý xem demo chưa? | Có nên làm tiếp |
| Q3 | Địa chỉ chữ cụ thể của studio? | Trang Liên hệ, footer |
| Q4 | Giờ mở cửa? | Trang Liên hệ |
| Q5 | Đoạn giới thiệu studio / USP? | Trang chủ |
| Q6 | Có bảng giá/gói dịch vụ muốn công khai không? | Dịch vụ |
| Q7 | Form đặt lịch gửi về đâu (Zalo, email, Google Sheet)? | FR-04 bản thật |
| Q8 | Tên/mã từng mẫu váy, phân loại concept trong thư mục ảnh? | FR-02, FR-03 |
| Q9 | Lưu ý / điều cần tránh? | Toàn site |
| Q10 | Có thêm ảnh **ngoại cảnh** thật không? Hiện mới có 1 ảnh (đồi cỏ, watermark "AOCUOI SEE" — dùng cho hero); bộ sưu tập vẫn chỉ có ảnh studio | Dịch vụ "Chụp ảnh cưới ngoại cảnh", FR-02 |
| Q11 | Tên chính thức của các concept và mẫu váy (hiện đặt tên theo nội dung ảnh)? | FR-02, FR-03 |
| Q12 | Mẫu ZZ108 có watermark "Ngọc Hà Bridal" — có ảnh sạch không? (đang tạm ẩn) | FR-03 |
| Q13 | Domain chính thức để khai báo `metadataBase` cho ảnh chia sẻ Facebook/Zalo? | FR-07 |
| Q14 | ~~Có ảnh ngày cưới và ảnh gia đình thật không?~~ — Đã có: người dùng gửi 23/12/2026 (`public/images/dich-vu/`). Cần sale xác nhận ảnh gia đình là ảnh của studio | Khối dịch vụ (FR-01) |

Tài nguyên cần tải: logo + ảnh từ 2 thư mục Drive ở mục 2 → đặt vào `public/images/` (xem quy tắc trong `AGENTS.md`).

## 10. Nhật ký thay đổi yêu cầu

| Ngày | Nội dung thay đổi | Nguồn (ai yêu cầu) | Mã yêu cầu bị ảnh hưởng |
|---|---|---|---|
| 23/12/2026 | Khởi tạo tài liệu từ Phiếu DEV 119 | Phiếu sale (Xuân Triết, giao 18/12/2026) | Tất cả |
| 23/12/2026 | Chốt hệ style (mục 6.1) và quy tắc tương phản thang xám (mục 6.2): tách viền ô nhập `#737373` khỏi đường kẻ `#E5E5E5`, chữ phụ trên nền đen `#A3A3A3`, khối dịch vụ dùng lưới đều thay Bento; favicon dùng chữ "See" + vương miện trên nền trắng | Người dùng (phân tích style theo styles.csv) | NFR-03, FR-01 → FR-06 |
| 23/12/2026 | Hero làm lại theo mẫu thiệp cưới: dùng ảnh ngoại cảnh thật của studio (`public/images/hero/ngoai-canh-doi-co-panorama.jpg`, người dùng gửi — bản panorama thay ảnh đầu cùng ngày); mép dưới ảnh cắt theo hoạ tiết hoa lá (`public/images/hero/hoa-van-mask.svg`, dev tự vẽ, chỉ dùng làm mask); tiêu đề căn giữa + dòng thông tin có vạch ngăn + khung viền mảnh | Người dùng (ảnh mẫu thiệp) | FR-01 |
| 23/12/2026 | Rà soát "AI slop" toàn trang: bỏ nhãn đánh số section và số thứ tự trang trí, bỏ chữ in hoa giãn ở nút/menu, bỏ pull quote không nguồn, ảnh chồng mép, chữ nghiêng nhấn và chỉ báo cuộn ở hero; khối dịch vụ đổi sang lưới đường kẻ + câu mô tả trung tính từng dịch vụ; mỗi ảnh chỉ dùng ở một section. Quy tắc ghi tại AGENTS.md mục 3 | Người dùng (/ui-taste) | FR-01, FR-02, FR-03 |
| 23/12/2026 | Trang chủ làm dạng **landing page một trang** theo brief thiết kế "Editorial Minimalism": menu điều hướng bằng anchor (`#bo-suu-tap`, `#kho-vay-cuoi`, `#dat-lich`, `#lien-he`); Bộ sưu tập & Kho váy hiển thị trích đoạn + lightbox; **form đặt lịch mở dạng popup** trên trang chủ (điền sẵn dịch vụ / mã váy). Các route `/bo-suu-tap`, `/kho-vay-cuoi`, `/dat-lich`, `/lien-he` để giai đoạn sau — khi làm thì đổi `navItems` trong `lib/site-config.ts` | Người dùng (dev phụ trách) | FR-01 → FR-06 |
| 23/12/2026 | Khối Giới thiệu làm lại theo ảnh mẫu (bố cục sổ ảnh): nền đen, tiêu đề + đoạn văn + ảnh nhỏ bên trái, ảnh dọc lớn và ảnh ngang nghiêng chồng mép bên phải, ghi chú viết tay (font Dancing Script, subset vietnamese) là tên concept thật. Không đặt câu trích dẫn như mẫu vì chưa có lời khách thật — thay bằng liên kết "Xem các dịch vụ" | Người dùng (ảnh mẫu) | FR-01 |
| 23/12/2026 | Hiệu ứng: 3 ảnh khối Giới thiệu nổi bồng bềnh như trên mặt nước (lặp liên tục, lệch nhịp từng ảnh); ảnh hero dịch nhẹ ngược hướng con trỏ chuột, khung mask hoa lá + viền đứng yên. Tắt khi giảm chuyển động; hiệu ứng con trỏ không chạy trên màn hình cảm ứng | Người dùng | FR-01 |
| 23/12/2026 | Khối Dịch vụ đổi từ lưới đường kẻ sang carousel xếp tầng (coverflow) theo ảnh mẫu; thêm ảnh minh hoạ thật cho 4 dịch vụ (studio, ngoại cảnh — dùng chung ảnh hero vì chưa có ảnh ngoại cảnh khác, thuê váy, makeup); ngày cưới và gia đình chưa có ảnh → thẻ chữ, thêm câu hỏi Q14 | Người dùng (ảnh mẫu) | FR-01 |
| 23/12/2026 | Khối Kho váy làm lại theo ảnh mẫu (sổ ảnh): tiêu đề căn giữa, dải 5 ảnh in viền trắng chồng mép nghiêng khác nhau, ghi chú viết tay (tên mẫu + mã) kèm liên kết "Hỏi thuê" từng mẫu; < 1024px trượt ngang | Người dùng (ảnh mẫu) | FR-03 |
| 23/12/2026 | Khối Bộ sưu tập làm lại: thanh tab 5 concept + cụm ảnh ghép khít theo ảnh mẫu (lưới 8×6 desktop, 4×6 mobile); trường `cover` thay bằng `mosaic` (bỏ ảnh đã dùng ở section khác); nút "Xem trọn bộ N ảnh" mở lightbox có bộ lọc | Người dùng (ảnh mẫu) | FR-02 |
| 23/12/2026 | Khối Dịch vụ: thêm ảnh minh hoạ thẻ 5 (Ảnh ngày cưới) và 6 (Chụp ảnh gia đình) do người dùng gửi (`public/images/dich-vu/`); carousel gắn với thanh cuộn (ghim section, cuộn để chuyển dịch vụ), chuyển từ vòng tròn sang thẳng hàng 1 → 6 | Người dùng | FR-01 |
| 23/12/2026 | Khối Dịch vụ: thẻ carousel lớn hơn (giãn rộng trên desktop, hiện 3 thẻ mỗi bên) và bo góc lớn theo ảnh mẫu — thêm token `--radius-card` 24px / `--radius-card-inner` 18px, chỉ dùng cho thẻ carousel dịch vụ (ngoại lệ của bo góc 8px ở mục 6.1) | Người dùng (ảnh mẫu) | FR-01 |
| 23/12/2026 | Khối Bộ sưu tập: cụm ảnh đổi từ lưới ghép khít 8×6 sang các cột so le theo ảnh mẫu (desktop 4 cột: 1–2–2–1 ảnh, mobile 2 cột; tối đa 6 ảnh, bố cục riêng cho concept 3–5 ảnh) | Người dùng (ảnh mẫu) | FR-02 |
| 23/12/2026 | Form đặt lịch: thêm ô tích bắt buộc đồng ý để studio liên hệ xác nhận lịch (theo ảnh mẫu, thay tên doanh nghiệp trong mẫu bằng See Wedding Studio) | Người dùng (ảnh mẫu) | FR-04 |
| 23/12/2026 | Hero: tiêu đề "Khoảnh khắc yêu thương, lưu giữ trọn vẹn" hiện từng từ từ mờ → rõ, trượt từ trên xuống (theo hiệu ứng BlurText của React Bits; tự viết bằng CSS, không cài thư viện `motion`). Ngoại lệ quy tắc "không stagger từng dòng chữ", chỉ cho tiêu đề hero | Người dùng | FR-01 |
| 23/12/2026 | Hero: đoạn giới thiệu có vệt sáng lướt lặp liên tục 2s (theo ShinyText của React Bits, tự viết bằng CSS). Đổi màu so với mẫu (#b5b5b5/#ffffff không đọc được trên nền trắng) → chữ `ink-soft`, vệt `ink`. Ngoại lệ quy tắc "không hiệu ứng lặp vô hạn", chỉ cho đoạn này; tắt khi giảm chuyển động | Người dùng | FR-01 |
