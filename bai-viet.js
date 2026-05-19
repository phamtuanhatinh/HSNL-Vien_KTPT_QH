/* ============================================================================
   DANH SÁCH BÀI VIẾT - VIỆN IDEP
   ============================================================================

   ĐÂY LÀ FILE QUAN TRỌNG NHẤT ĐỂ QUẢN LÝ BÀI VIẾT.

   Khi đăng bài mới, cán bộ truyền thông chỉ cần:
   1. Tạo file HTML bài viết (copy từ template)
   2. Thêm 1 khối { ... } vào danh sách bên dưới (copy mẫu có sẵn)
   3. Điền thông tin vào các ô

   QUY TẮC:
   - "loai": chỉ dùng 1 trong 3 giá trị: "tin-tuc" | "du-an" | "chuyen-gia"
   - "ngay": định dạng YYYY-MM-DD (năm-tháng-ngày), ví dụ "2026-04-20"
   - "chuDe": chủ đề để lọc (xem danh sách chủ đề bên dưới)
   - "anh": tên file ảnh thumbnail (phải upload ảnh này lên GitHub)
   - "link": tên file HTML của bài viết
   - Bài mới THÊM VÀO ĐẦU danh sách (ngay sau dấu [ ) để hiện lên trước

   CÁC CHỦ ĐỀ GỢI Ý:
   - Tin tức: "Hội thảo", "Tư vấn", "Đào tạo", "Hợp tác", "Công bố"
   - Dự án: "Quy hoạch", "Kinh tế xanh", "Đào tạo", "Công nghệ", "Tư vấn DN"
   - Chuyên gia: "Chính sách Đất đai", "Quy hoạch", "Pháp luật Đất đai"
   ============================================================================ */

const DANH_SACH_BAI_VIET = [

    /* ===== MẪU: COPY KHỐI NÀY KHI ĐĂNG BÀI MỚI =====
    {
        loai: "tin-tuc",
        tieuDe: "Tiêu đề bài viết",
        moTa: "Mô tả ngắn 1-2 câu hiển thị trong danh sách",
        ngay: "2026-01-01",
        chuDe: "Hội thảo",
        diaDiem: "Hà Nội",
        tacGia: "Phạm Văn Tuấn",
        anh: "thumb_tenbai.jpg",
        link: "tin-tenbai.html"
    },
    ===== HẾT MẪU ===== */

    // ===================== TIN TỨC & SỰ KIỆN =====================
    {
        loai: "tin-tuc",
        tieuDe: "Hội thảo Phát triển thị trường Khoa học và Công nghệ tại tỉnh Quảng Ninh",
        moTa: "Sở KH&CN Quảng Ninh phối hợp với Viện IDEP tổ chức Hội thảo Đề án Phát triển thị trường KH&CN tỉnh Quảng Ninh đến năm 2030. PGS.TS. Nguyễn An Thịnh đồng chủ trì.",
        ngay: "2025-12-24",
        chuDe: "Hội thảo",
        diaDiem: "Quảng Ninh",
        tacGia: "Phạm Văn Tuấn",
        anh: "thumb_quangninh.jpg",
        link: "tin-quangninh.html"
    },
    {
        loai: "tin-tuc",
        tieuDe: "Thẩm định Điều chỉnh Quy hoạch tỉnh Cao Bằng thời kỳ 2021-2030",
        moTa: "PGS.TS. Nguyễn An Thịnh tham gia Phiên họp thẩm định Điều chỉnh Quy hoạch tỉnh Cao Bằng do UBND tỉnh chủ trì, đóng góp chuyên môn về định hướng phát triển vùng.",
        ngay: "2026-02-11",
        chuDe: "Tư vấn",
        diaDiem: "Cao Bằng",
        tacGia: "Phạm Văn Tuấn",
        anh: "thumb_caobang.jpg",
        link: "#"
    },
    {
        loai: "tin-tuc",
        tieuDe: "Tập huấn Ứng dụng Trí tuệ nhân tạo (AI) cho doanh nghiệp Ninh Bình",
        moTa: "Viện IDEP phối hợp với Sở KH&CN Ninh Bình tổ chức khóa tập huấn ứng dụng AI trong quản lý, sản xuất, kinh doanh. PGS.TS. Nguyễn An Thịnh và TS. Hoàng Quốc Lâm trực tiếp giảng dạy.",
        ngay: "2025-12-15",
        chuDe: "Đào tạo",
        diaDiem: "Ninh Bình",
        tacGia: "Phạm Văn Tuấn",
        anh: "thumb_ai.jpg",
        link: "#"
    },

    // ===================== DỰ ÁN =====================
    {
        loai: "du-an",
        tieuDe: "Lễ ký kết hợp tác R&D với Công ty Cổ phần Dinh dưỡng Hải Thịnh",
        moTa: "Viện IDEP và Công ty CP Dinh dưỡng Hải Thịnh ký kết hợp tác tư vấn phát triển chuỗi cửa hàng nông sản - thực phẩm an toàn. TS. Hoàng Quốc Lâm đại diện Viện ký kết.",
        ngay: "2025-11-27",
        chuDe: "Tư vấn DN",
        diaDiem: "Bắc Ninh",
        tacGia: "Phạm Văn Tuấn",
        anh: "thumb_haithinh.jpg",
        link: "tin-haithinh.html"
    },
    {
        loai: "du-an",
        tieuDe: "Xây dựng Sổ tay Hệ giá trị xanh — Cẩm nang sống xanh tại tỉnh Khánh Hòa",
        moTa: "Viện IDEP tư vấn xây dựng bộ sổ tay hệ giá trị xanh, tuyên truyền và hướng dẫn thực hành sống xanh cho các nhóm đối tượng trên địa bàn tỉnh Khánh Hòa.",
        ngay: "2025-12-01",
        chuDe: "Kinh tế xanh",
        diaDiem: "Khánh Hòa",
        tacGia: "Phạm Văn Tuấn",
        anh: "thumb_khanhhoa.jpg",
        link: "#"
    },

    // ===================== TIẾNG NÓI CHUYÊN GIA =====================
    {
        loai: "chuyen-gia",
        tieuDe: "Hoàn thiện chính sách định giá đất theo nguyên tắc thị trường: Từ quy định pháp luật đến thực tiễn triển khai",
        moTa: "Phân tích chuyên sâu về định giá đất theo nguyên tắc thị trường trong Luật Đất đai 2024 - những vướng mắc thực tiễn và kiến nghị hoàn thiện.",
        ngay: "2026-04-20",
        chuDe: "Chính sách Đất đai",
        diaDiem: "",
        tacGia: "TS. Hoàng Quốc Lâm",
        anh: "logo_idep.jpg",
        link: "cg-dinh-gia-dat.html"
    },

];
