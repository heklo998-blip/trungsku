# SKU Master Web — Cloudflare Pages + Supabase

## Cấu trúc chuẩn
- `public/index.html`: website chính. File này có tích hợp đọc/ghi dữ liệu dùng chung với Supabase.
- `functions/`: giữ lại các API Cloudflare KV cũ để không làm mất cấu hình triển khai đang có. Phiên bản giao diện hiện tại sử dụng Supabase làm nguồn dữ liệu dùng chung.

## Cấu hình Cloudflare Pages
- Production branch: `main`
- Root directory: để trống (repository root)
- Build command: để trống
- Build output directory: `public`
- Giữ nguyên project hiện tại và các thiết lập hiện có; không tạo project mới.

## Supabase
Website dùng Project URL và Publishable key đã cấu hình trong `public/index.html`, bảng `public.shared_app_data`.
Bảng cần có quyền RLS SELECT, INSERT, UPDATE cho role `anon` như đã thiết lập trong project.

## Lưu ý
- Không đặt file HTML ở cả root và `public/`; chỉ dùng `public/index.html` để tránh nhầm lẫn nguồn triển khai.
- Không xóa project Supabase hoặc dữ liệu hiện có.
- Không đưa Secret/service_role key vào HTML.
