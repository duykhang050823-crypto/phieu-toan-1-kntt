# Hướng dẫn Triển khai (Vercel + Supabase) – Phiếu Học Tập Toán 2 KNTT

Ứng dụng **Phiếu Học Tập Toán 2 – KNTT** hoàn toàn miễn phí 100%, tập trung vào 14 Chủ đề / 75 Bài học SGK Toán 2 – Kết nối tri thức với cuộc sống.

---

## Bước 1: Tạo dự án Supabase (Đăng nhập Google & Lưu phiếu Đám mây)

1. Truy cập [https://supabase.com](https://supabase.com) → tạo dự án mới (chọn khu vực **Singapore**).
2. Mở **SQL Editor** → dán toàn bộ nội dung file `supabase/schema.sql` → bấm **Run**.
3. Vào **Authentication → Providers → Google**: bật Google OAuth và thêm tên miền Vercel vào **URL Configuration**.
4. Vào **Project Settings → API** lấy `Project URL`, `anon public` key và `service_role` key.

---

## Bước 2: Triển khai Backend AI Proxy (Không cần giáo viên nhập API Key)

**Cách A – Dùng Supabase Edge Function:**
```bash
npm install -g supabase
supabase login
supabase link --project-ref <PROJECT_REF>
supabase secrets set GEMINI_API_KEY="AIzaSy..."
supabase functions deploy gemini-proxy --no-verify-jwt
```

**Cách B – Dùng Vercel Serverless API (`/api/ai`):**
- Thêm `GEMINI_API_KEY` vào Vercel Environment Variables và đặt `VITE_AI_PROXY_URL=/api/ai`.

---

## Bước 3: Triển khai Frontend lên Vercel

1. Đẩy mã nguồn lên GitHub (không commit file `.env`).
2. Vào [https://vercel.com](https://vercel.com) → **Add New Project** → chọn repo.
3. Điền các biến từ `.env.example` vào **Environment Variables** và bấm **Deploy**.

---

## Chạy cục bộ (Local Development)

```bash
npm install
npm run dev
```
- Khi chưa điền `.env`, ứng dụng chạy mượt ở chế độ lưu cục bộ (`localStorage`).
- Để thử Trợ lý AI cục bộ không cần server, vào **Đăng nhập › Cài đặt nâng cao › Nhà phát triển** để nhập tạm Gemini API Key.
