# VESSELcalc — Tính bền & thể tích bình áp lực (PWA)

Công cụ tính sơ bộ bình áp lực trụ đứng hoặc nằm, chạy trên trình duyệt, cài được như app và dùng offline sau lần mở đầu.

- Địa chỉ: https://decoolboy-source.github.io/VESSELcalc/
- Giới thiệu: https://decoolboy-source.github.io/cong-cu/tinh-ben-binh-ap-luc/

## Chức năng

| Thẻ | Nội dung |
|---|---|
| Tổng quan | Hình vẽ bình theo tỷ lệ, kích thước chính, cảnh báo |
| Tính bền | Ứng suất cho phép, chiều dày yêu cầu vỏ trụ và đầu bình, áp suất cho phép theo tôn chọn, diễn giải công thức thay số, thử thủy lực |
| Thể tích & mức lỏng | Thể tích theo mức lỏng (kéo thanh trượt), tìm mức lỏng theo % thể tích, bảng hiệu chuẩn xuất CSV |
| Khối lượng & vật tư | Khối lượng rỗng / vận hành / đầy nước, số tấm tôn vỏ, phôi đầu bình, diện tích sơn – cách nhiệt |
| Báo cáo | Trang A4 để in hoặc lưu PDF |

- Kiểu đầu: elip 2:1, chỏm cầu F&D (R = D, r = 6 %D), bán cầu, phẳng.
- Tiêu chuẩn: TCVN 8366:2010 (phương pháp GOST 14249) hoặc ASME BPVC Section VIII Div.1 (UG-27, UG-32, Appendix 1-4, UG-34, UG-99).
- Bổ sung chiều dày: ăn mòn C₁, dung sai âm của tôn C₂, độ mỏng đi khi dập đầu.
- Thử thủy lực: QCVN 01:2008/BLĐTBXH (TCVN) hoặc 1,3 × P thiết kế (ASME), kiểm ứng suất khi thử.
- Quy ước NASA-CALC-L04 (ô chọn ở mục 5, nút L04 tự bật): D tính = D − 2T, nắp elip T + 2 mm, cao nắp OD/4 − Tn, gờ thẳng 30 mm, thử 1,3 × P, tôn 4–30 mm.
- Lưu/mở thông số bằng file `.json`; trình duyệt tự nhớ lần nhập gần nhất.
- Giao diện theo chuẩn nasa-ui v2 (từ 1.4.0): màu xanh NASA, sáng/tối theo máy hoặc chọn trong menu ⋯, font Be Vietnam Pro tự host trong `assets/nasa-ui/`. Hình vẽ bình và trang báo cáo luôn nền trắng để in.
- Liên kết nhóm NASA-CALC (từ 1.1.0):
  - **Nhận từ L03**: dán 1 dòng NASA-CALC-L03 `TH_XuatL04` (cột B:J) — ký hiệu, tên, hướng, D ngoài, L tổng, phía áp suất (hạ áp 13 / trung áp 12 / cao áp 18 barg khi không nhập áp suất riêng), T kim loại min, bề dày thân.
  - **Gửi sang L03**: chép 1 dòng (ký hiệu, D, L, T thân, T nắp, Dt, V, khối lượng rỗng) để dán vào NASA-CALC-L03 `Nhap_TuL04` cột B:I.
  - **Hệ số NASA-CALC-L04** (menu ⋯): [σ] = Rm/4, ASTM A516 Gr.70, φ vỏ 0,8, φ đầu 1,0, C = 2 mm (như NASA-CALC-L04 v2.0).
  - Ô đường kính gợi ý dãy đường kính ngoài vỏ chuẩn NASA (OD 219,1–610 ống thép; 700–2400 cuốn tôn).

Chưa tính: lỗ khoét và gia cường, áp suất ngoài/chân không, gối đỡ, tải gió và động đất. Kết quả chỉ để tham khảo sơ bộ, không thay thế thiết kế có thẩm tra.

## Ví dụ kết quả (giá trị mặc định)

Bình đứng, OD 1000 mm, dài tổng 3000 mm, đầu elip 2:1, SS400, P = 13 kg/cm², φ vỏ 0,85, C₁ = 2 mm, C₂ = 0,3 mm, TCVN 8366:

- [σ] = min(400/2,6; 245/1,5) = 153,8 MPa; áp suất tính 1,294 MPa (gồm cột lỏng).
- Vỏ: s = 4,91 mm → tôn 8 mm, [P] = 1,50 MPa. Đầu: s = 4,16 mm → tôn 8 mm, [P] = 1,53 MPa. Đạt.
- Thể tích chứa 2,145 m³; khối lượng rỗng khoảng 684 kg.

## Cấu trúc

```
index.html        Toàn bộ giao diện và tính toán (không thư viện ngoài)
manifest.json     Khai báo PWA
sw.js             Service worker — cache offline, tên cache VESSELcalc-v<số>
icon-*.png        Icon app
assets/nasa-ui/   Phần giao diện dùng chung (nasa-ui.js sáng/tối, icons.js icon Lucide, font BVP)
```

## Chạy thử trên máy

```
python -m http.server 8080
```

rồi vào http://localhost:8080/. Mở trực tiếp `index.html` bằng trình duyệt cũng chạy được (không có offline).

## Triển khai

GitHub Pages từ nhánh `main`, thư mục gốc.

- Service worker đăng ký tương đối, phạm vi `./`; chỉ xóa cache có tiền tố `VESSELcalc-`.
- Khóa localStorage: `VESSELcalc:state`; giao diện sáng/tối dùng khóa chung `nasa-ui:theme`.
- Cập nhật bản mới: tăng `CACHE_NAME` trong `sw.js` và `BUILD_VERSION` trong `index.html`, push lên `main`.
