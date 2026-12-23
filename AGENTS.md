<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

# QUY TẮC DỰ ÁN — SEE WEDDING STUDIO (Phiếu DEV 119)

> Các quy tắc dưới đây là **bắt buộc** cho mọi thay đổi (người hoặc AI). Khối `nextjs-agent-rules` ở trên do `next dev` quản lý — không sửa trong hai marker đó; quy tắc dự án chỉ viết ở phần này.

## 0. Nguồn yêu cầu

- Phạm vi dự án nằm ở **[docs/REQUIREMENTS.md](docs/REQUIREMENTS.md)**. Đọc file này trước khi làm bất kỳ việc gì.
- Mọi tính năng / trang / khối nội dung phải truy vết được về một mã yêu cầu (`FR-xx`, `NFR-xx`) trong tài liệu đó.
- Việc **không có** trong tài liệu (hoặc nằm trong mục "Ngoài phạm vi") → **dừng lại hỏi người dùng**. Nếu được đồng ý: ghi vào mục "10. Nhật ký thay đổi yêu cầu" (ngày, nội dung, người yêu cầu, mã bị ảnh hưởng) **trước**, rồi mới code.
- Khi có thông tin mới từ sale/khách (giá, địa chỉ, giờ mở cửa, hạn demo…): cập nhật `docs/REQUIREMENTS.md` (bảng thông tin + mục 9 + nhật ký) **và** file dữ liệu trong code cùng lúc.

## 1. Trung thực nội dung (quan trọng nhất)

- **Không bịa** thông tin doanh nghiệp: giá, địa chỉ, giờ mở cửa, số năm kinh nghiệm, số cặp đôi, giải thưởng, đánh giá/testimonial, tên nhân viên, tên người liên hệ.
- Dữ liệu chưa có → dùng placeholder dạng `[CẦN BỔ SUNG: <mô tả>]` trong file dữ liệu, để tìm được bằng `grep "CẦN BỔ SUNG"`. Trên giao diện demo có thể ẩn khối đó hoặc dùng câu chữ trung tính, nhưng không được trình bày thông tin giả như thật.
- Tên 6 dịch vụ phải **giữ nguyên văn và đúng thứ tự** như mục 5 của tài liệu yêu cầu.
- Ảnh chỉ dùng **ảnh của khách** (thư mục Drive trong tài liệu). Chưa có ảnh → dùng khối placeholder trung tính (nền xám nhạt), không dùng ảnh stock/ảnh studio khác giả làm ảnh của khách.

## 2. Nguồn dữ liệu duy nhất

- Toàn bộ thông tin doanh nghiệp (tên, SĐT, Zalo, Facebook, Maps, tỉnh, danh sách dịch vụ, menu) đặt trong **một file**: `lib/site-config.ts`. Danh sách concept và váy cưới đặt trong `lib/data/` (vd. `collections.ts`, `dresses.ts`).
- **Cấm hard-code** SĐT, link Facebook/Zalo/Maps, tên dịch vụ rải rác trong component — luôn import từ `lib/site-config.ts`.
- Liên kết chuẩn: `tel:0348991992`, `https://zalo.me/0348991992`, `https://www.facebook.com/seewedding.vn`, `https://maps.app.goo.gl/u81LjX5v3Mi7VqiD6`. SĐT hiển thị dạng `0348 991 992`.

## 3. Thiết kế (theo mục 6 tài liệu yêu cầu)

- Chỉ dùng bảng màu **trắng – đen – xám trung tính**. Khai báo thành token trong `app/globals.css` (`@theme`) và chỉ dùng qua token/class Tailwind; không viết mã màu lẻ trong component.
- Theo **hệ style ở mục 6.1** và **quy tắc tương phản ở mục 6.2** của `docs/REQUIREMENTS.md`. Tóm tắt bắt buộc:
  - Viền ô nhập / chip form: token `field` (#737373). Token `line` (#E5E5E5) **chỉ** cho đường kẻ trang trí.
  - `ink-mute` (#737373) chỉ cho caption ngắn; đoạn văn dùng `ink-soft`. Chữ phụ trên nền đen dùng `on-dark-soft` (#A3A3A3).
  - Bo góc qua token: `rounded-control` (6px, nút/ô nhập), `rounded-panel` (8px, thẻ/hộp thoại), `rounded-media` (4px, ảnh); riêng thẻ carousel dịch vụ dùng `rounded-card` (24px) / `rounded-card-inner` (18px) theo ảnh mẫu. Không đổ bóng (`shadow-*`).
  - Kiểu nút/ô nhập lấy từ `components/ui/button-styles.ts` (`btn.*`, `field`) — không tự viết lại.
  - Exaggerated Minimalism (serif mảnh cỡ lớn) chỉ cho Hero + tiêu đề; letter-spacing tiêu đề ≥ 0.
  - Chip/toggle đang chọn: dấu tích + chữ đậm, không chỉ đổi màu. Touch target ≥ 44px, chữ nội dung ≥ 16px, ô nhập 16px.
  - Không hiệu ứng lặp vô hạn (glow/pulse); transition 200–300ms. Ngoại lệ người dùng yêu cầu: 3 ảnh khối Giới thiệu nổi bồng bềnh (`.float-water`, biên độ ≤ 9px) và ảnh hero dịch nhẹ theo con trỏ (`.hero-parallax`, chỉ chuột/trackpad) — cả hai tắt khi `prefers-reduced-motion`; đoạn giới thiệu hero có vệt sáng lướt lặp liên tục (`.shiny-text`, theo ShinyText của React Bits — chữ `ink-soft`, vệt `ink`, không dùng màu sáng trên nền trắng), cũng tắt khi giảm chuyển động — không dùng ở section khác.
- **Chống "AI slop"** (rà 23/12/2026 — không đưa lại các mẫu rập khuôn sau):
  - Không nhãn đánh số kiểu `01 —— TÊN SECTION` trên tiêu đề, không đánh số 01/02/03 cho thẻ, concept, menu khi thứ tự không mang nghĩa.
  - Không chữ IN HOA giãn chữ cho nút, menu, nhãn — dùng chữ thường (sentence case), 15px trở lên; dấu tiếng Việt in hoa bị chồng, khó đọc.
  - Không chữ nghiêng nhấn trong tiêu đề, không ảnh "polaroid" chồng mép (ngoại lệ theo ảnh mẫu người dùng gửi: khối Giới thiệu và khối Kho váy — ảnh viền trắng nghiêng nhẹ + ghi chú viết tay `font-hand` là tên concept / tên mẫu thật; không dùng ở section khác), không chỉ báo "cuộn để khám phá", không câu trích dẫn không có nguồn (pull quote bịa), không vạch đậm bên trái làm trang trí.
  - Không lặp cùng một câu/nút trong mọi ô (vd. "Liên hệ để nhận báo giá" ×6) — nói một lần ở phần mô tả; hành động phụ trong lưới dùng `textLink`, không dùng nút viền to lặp lại.
  - Không dùng một ảnh ở hai section; ảnh trong cụm ảnh bộ sưu tập chọn qua trường `mosaic` trong `lib/data/collections.ts` (bỏ ảnh đã dùng ở section khác).
  - Không dùng chữ thay icon (vd. chữ "Zalo" làm icon trong danh sách); chỉ giữ `ZaloBadge` ở nút nổi và form.
  - Hiệu ứng hiện dần: một lần cho mỗi khối, không stagger từng dòng chữ. Ngoại lệ người dùng yêu cầu: **riêng tiêu đề hero** hiện từng từ từ mờ → rõ (`components/ui/blur-text.tsx`, CSS thuần, chạy một lần khi tải, tắt khi `prefers-reduced-motion`) — không dùng cho tiêu đề section khác.
- **Không** dùng màu có sắc độ (gold, be, hồng, `#EFE8DC`…) — đó là dư âm của template cũ, phải loại bỏ dần khi chạm tới.
- **Không** bật dark mode tự động theo hệ thống (xoá khối `prefers-color-scheme: dark` hiện có khi làm phần giao diện).
- Font phải có subset `vietnamese` (kiểm tra khi dùng `next/font/google`). Geist hiện tại chỉ load `latin` → thay khi dựng giao diện.
- Tối giản, nhẹ nhàng: nhiều khoảng trắng, ảnh lớn, ít chữ, animation nhẹ. Tái sử dụng hệ `data-reveal` sẵn có trong `globals.css`, luôn tôn trọng `prefers-reduced-motion`.
- Mobile-first, kiểm tra ở 360px, 768px, 1280px.

## 4. Kỹ thuật

- Stack: **Next.js 16 (App Router) · React 19 · TypeScript strict · Tailwind CSS v4 · Ant Design 6**. Không thêm thư viện mới khi chưa hỏi.
- Trước khi dùng API Next.js nào, đọc tài liệu trong `node_modules/next/dist/docs/` (theo khối quy tắc Next.js ở trên). Nếu thư mục đó không tồn tại, chạy lại `npm install` hoặc báo người dùng — không đoán API theo trí nhớ. Lưu ý `next.config.ts` đang bật `cacheComponents` và `partialPrefetching`.
- Mặc định **Server Component**; chỉ thêm `'use client'` cho phần thật sự cần tương tác (form, lightbox, bộ lọc, menu mobile). Tách nhỏ phần client, không đánh dấu cả trang là client.
- Tailwind cho layout/giao diện; Ant Design chỉ dùng cho control phức tạp (DatePicker, Select, Form, Modal) và phải được theme về trắng/đen qua `ConfigProvider`.
- Ảnh: luôn dùng `next/image` với `alt` tiếng Việt có nghĩa và `sizes` phù hợp; ảnh hero dùng `priority`. Ảnh đặt trong `public/images/<nhóm>/` với tên file chữ thường, không dấu, gạch ngang (vd. `public/images/vay-cuoi/vay-01.jpg`).
- Import bằng alias `@/`. Component dùng chung đặt ở `components/`, theo từng trang ở `components/<trang>/`.
- Route theo tài liệu yêu cầu, slug tiếng Việt không dấu: `/`, `/bo-suu-tap`, `/kho-vay-cuoi`, `/dat-lich`, `/lien-he`. Không tạo route khác nếu chưa có trong tài liệu.

## 5. Ngôn ngữ & SEO

- Toàn bộ chữ trên giao diện: **tiếng Việt có dấu đầy đủ**, không lẫn tiếng Anh (trừ tên riêng "See Wedding Studio").
- `<html lang="vi">`. Mỗi trang có `metadata` riêng (title, description tiếng Việt). Không để sót title/description của template cũ ("Booking Homestay", "Generated by create next app").
- Comment trong code có thể viết tiếng Việt.

## 6. Form đặt lịch (FR-04)

- Bản demo **không có backend**: validate phía client, báo thành công kèm nút Zalo/Gọi. Không viết câu kiểu "Chúng tôi đã nhận được và lưu yêu cầu" như thể có hệ thống thật, trừ khi đã nối backend.
- Validate SĐT Việt Nam: 10 chữ số, bắt đầu bằng `0`. Không cho chọn ngày trong quá khứ.
- Danh sách dịch vụ trong form lấy từ `lib/site-config.ts`.

## 7. Định nghĩa "Xong" cho mỗi thay đổi

Trước khi báo xong, phải đạt tất cả:

1. `npm run lint` không lỗi.
2. `npm run build` thành công.
3. Thay đổi truy vết được về mã yêu cầu trong `docs/REQUIREMENTS.md` (nêu mã trong mô tả/commit).
4. Đã xem giao diện ở mobile và desktop (nếu có thay đổi UI).
5. Không có màu ngoài bảng trắng/đen/xám, không có chữ tiếng Anh sót trên giao diện, không có thông tin bịa.
6. Nếu thêm placeholder `[CẦN BỔ SUNG]` mới → bổ sung câu hỏi tương ứng vào mục 9 của tài liệu yêu cầu.

## 8. Khi giao demo

- Cập nhật bảng mục 1 trong `docs/REQUIREMENTS.md` (Dev phụ trách, Trạng thái demo, Link demo) để khớp với 3 ô vàng trên phiếu; nhắc người dùng chọn "Xong - chờ sale gửi" trên phiếu.
- Liệt kê lại cho người dùng các mục `[CẦN BỔ SUNG]` còn tồn tại (`grep -r "CẦN BỔ SUNG"`).
