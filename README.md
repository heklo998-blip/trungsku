# SKU Master Web — Cloudflare Pages + KV

## Cấu trúc triển khai
- `public/index.html`: giao diện website.
- `functions/api/meta.js`: API đọc metadata từ Cloudflare KV.
- `functions/api/file/[type].js`: API đọc/ghi file SKU và Giá Vật Tư.

## Cấu hình Cloudflare Pages
- Root directory: để trống (repository root).
- Build command: để trống.
- Build output directory: `public`.
- Trong Settings → Bindings, tạo KV namespace binding:
  - Variable name: `SKU_KV`
  - KV namespace: namespace KV của project.
- Sau khi thêm binding, tạo deployment mới.

## API
- `GET /api/meta`
- `GET /api/file/sku`
- `PUT /api/file/sku`
- `GET /api/file/price`
- `PUT /api/file/price`

Các file được lưu trong KV với key `file_sku`, `file_price` và metadata ở key `meta`.
