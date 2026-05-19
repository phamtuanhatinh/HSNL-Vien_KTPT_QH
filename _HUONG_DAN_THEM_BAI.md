# 📝 HƯỚNG DẪN NHANH: THÊM BÀI VIẾT MỚI

> Áp dụng cho website IDEP phiên bản có Trang danh sách (danh-sach.html)

---

## 🎯 TỔNG QUAN: Khi đăng 1 bài mới, làm 3 việc

1. Tạo file HTML bài viết (copy từ template)
2. Upload ảnh lên GitHub
3. **Thêm 1 khối thông tin vào file `bai-viet.js`** ← Đây là việc quan trọng nhất

Sau 3 việc này, bài tự động xuất hiện ở: trang danh sách (danh-sach.html), có thể lọc/tìm kiếm được.

---

## 📋 CHI TIẾT TỪNG BƯỚC

### Bước 1: Tạo file HTML bài viết

- Vào GitHub, mở file `_TEMPLATE_BAI_VIET.html`
- Copy toàn bộ, tạo file mới tên `tin-XXX.html` (vd: `tin-hoithao-hatinh.html`)
- Thay nội dung các đoạn `[[ ]]`
- **Quy tắc đặt tên file:**
  - Tin tức/dự án: `tin-tenbai.html`
  - Bài chuyên gia: `cg-tenbai.html`
  - Chỉ chữ thường, không dấu, ngăn cách bằng `-`

### Bước 2: Upload ảnh

- Chuẩn bị ảnh thumbnail tỷ lệ 16:9 (vd: 800x450 px)
- Đặt tên: `thumb_tenbai.jpg` (không dấu)
- Upload lên GitHub repo (Add file → Upload files)

### Bước 3: Thêm vào file `bai-viet.js` ⭐ QUAN TRỌNG

Mở file `bai-viet.js` trên GitHub, click Edit (bút chì).

Tìm dòng `const DANH_SACH_BAI_VIET = [` (gần đầu file).

**Ngay sau dòng đó**, dán khối mẫu này vào và điền thông tin:

```javascript
    {
        loai: "tin-tuc",
        tieuDe: "Tiêu đề đầy đủ của bài viết",
        moTa: "Mô tả ngắn 1-2 câu, hiển thị trong danh sách",
        ngay: "2026-05-15",
        chuDe: "Hội thảo",
        diaDiem: "Hà Tĩnh",
        tacGia: "Phạm Văn Tuấn",
        anh: "thumb_hatinh.jpg",
        link: "tin-hoithao-hatinh.html"
    },
```

**Giải thích các ô:**

| Ô | Điền gì | Lưu ý |
|---|---|---|
| `loai` | `tin-tuc` HOẶC `du-an` HOẶC `chuyen-gia` | Chỉ 1 trong 3, viết đúng y hệt |
| `tieuDe` | Tiêu đề bài | Trong dấu " " |
| `moTa` | Tóm tắt ngắn | 1-2 câu |
| `ngay` | Ngày đăng | Định dạng `YYYY-MM-DD` (năm-tháng-ngày) |
| `chuDe` | Chủ đề | Để lọc, xem bảng dưới |
| `diaDiem` | Nơi diễn ra | Có thể để trống `""` |
| `tacGia` | Người viết | |
| `anh` | Tên file ảnh thumbnail | Đúng tên đã upload |
| `link` | Tên file HTML bài viết | Đúng tên đã tạo ở Bước 1 |

**Bài mới THÊM VÀO ĐẦU danh sách** (ngay sau dấu `[`) để hiện lên trước.

⚠️ **Nhớ:** Mỗi khối kết thúc bằng dấu phẩy `,`

---

## 📌 DANH SÁCH CHỦ ĐỀ GỢI Ý (ô "chuDe")

**Tin tức (`loai: "tin-tuc"`):**
- `Hội thảo` — hội thảo khoa học
- `Tư vấn` — tư vấn quy hoạch, chính sách
- `Đào tạo` — tập huấn, bồi dưỡng
- `Hợp tác` — ký kết, hợp tác
- `Công bố` — công bố báo cáo, nghiên cứu

**Dự án (`loai: "du-an"`):**
- `Quy hoạch`
- `Kinh tế xanh`
- `Đào tạo`
- `Công nghệ`
- `Tư vấn DN` — tư vấn doanh nghiệp

**Tiếng nói Chuyên gia (`loai: "chuyen-gia"`):**
- `Chính sách Đất đai`
- `Quy hoạch`
- `Pháp luật Đất đai`

(Có thể tạo chủ đề mới — hệ thống tự động thêm nút lọc)

---

## ✅ VÍ DỤ HOÀN CHỈNH

Giả sử đăng bài: Hội thảo về quy hoạch tại Hà Tĩnh ngày 15/05/2026.

**File HTML:** `tin-hoithao-hatinh.html`
**Ảnh:** `thumb_hatinh.jpg`

**Thêm vào `bai-viet.js`:**

```javascript
const DANH_SACH_BAI_VIET = [

    {
        loai: "tin-tuc",
        tieuDe: "Hội thảo Quy hoạch phát triển kinh tế - xã hội tỉnh Hà Tĩnh đến 2030",
        moTa: "Viện IDEP phối hợp với UBND tỉnh Hà Tĩnh tổ chức hội thảo lấy ý kiến chuyên gia về định hướng quy hoạch phát triển.",
        ngay: "2026-05-15",
        chuDe: "Hội thảo",
        diaDiem: "Hà Tĩnh",
        tacGia: "Phạm Văn Tuấn",
        anh: "thumb_hatinh.jpg",
        link: "tin-hoithao-hatinh.html"
    },

    // ... các bài cũ giữ nguyên bên dưới ...
```

Lưu lại (Commit) → Sau 2-3 phút bài hiện trên website.

---

## 🔄 CẬP NHẬT TRANG CHỦ (tùy chọn)

Trang chủ chỉ hiện 3 tin mới nhất. Nếu muốn bài mới hiện luôn trên trang chủ:

- Mở `index.html`, tìm `<!-- NEWS - TIN TỨC`
- Copy 1 thẻ `<article class="news-card">...</article>`
- Sửa link, ảnh, tiêu đề, ngày
- Xóa bớt 1 thẻ cũ nhất (để giữ 3 thẻ)

**Lưu ý:** Bước này không bắt buộc. Trang danh sách (danh-sach.html) tự động cập nhật từ `bai-viet.js` rồi.

---

## ❓ XỬ LÝ LỖI

| Lỗi | Nguyên nhân | Cách sửa |
|---|---|---|
| Trang danh sách trắng xóa | Lỗi cú pháp trong `bai-viet.js` | Kiểm tra dấu `,` và `"` đầy đủ |
| Bài không hiện | Sai `loai` | Phải là `tin-tuc`/`du-an`/`chuyen-gia` |
| Ảnh vỡ | Sai tên ảnh | Kiểm tra `anh:` khớp tên file đã upload |
| Click không mở bài | Sai `link` | Kiểm tra `link:` khớp tên file HTML |

**Mẹo kiểm tra cú pháp:** Copy nội dung `bai-viet.js` dán vào https://jsonlint.com để kiểm tra (bỏ phần `const DANH_SACH_BAI_VIET = ` và dấu `;` cuối).

---

*Tài liệu hỗ trợ vận hành website Viện IDEP — Cập nhật 05/2026*
