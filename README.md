# CatatKue - Deploy Guide (Gratis Total)

Stack: **Supabase (DB) + Cloudflare Workers (API) + Cloudflare Pages (Frontend)**

---

## 📁 Struktur File

```
catatkue/
├── index.html              # Frontend (upload ke Cloudflare Pages)
├── worker/
│   └── index.js            # Backend API (paste ke Cloudflare Workers Dashboard)
└── supabase-schema.sql     # Jalankan di Supabase SQL Editor
```

---

## 🚀 Langkah Deploy (15-20 Menit)

### 1. SUPABASE — Database (5 menit)

1. Buka [supabase.com](https://supabase.com) → **Start your project** → Buat project baru
2. Tunggu selesai (1-2 menit)
3. **SQL Editor** → **New query** → Paste isi `supabase-schema.sql` → **Run**
4. **Settings → API** → Catat:
   - `Project URL` → `https://xxxxx.supabase.co`
   - `anon public` key → `eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...`

---

### 2. CLOUDFLARE WORKERS — API Backend (5 menit)

1. Buka [dash.cloudflare.com](https://dash.cloudflare.com) → **Workers & Pages** → **Create Worker**
2. Nama: `catatkue-api` (atau bebas) → **Deploy**
3. Klik worker tersebut → **Edit code** → **Hapus semua** → Paste isi `worker/index.js` → **Save and Deploy**
4. **Settings → Variables and Secrets** → **Add** (pilih **Secret**, bukan Variable):
   | Name | Value |
   |------|-------|
   | `SUPABASE_URL` | `https://xxxxx.supabase.co` (dari step 1) |
   | `SUPABASE_ANON_KEY` | `eyJhbGci...` (dari step 1) |
5. **Save and Deploy** lagi

**Test API:**
```
https://catatkue-api.YOUR_SUBDOMAIN.workers.dev/api/produk
```
Harus balik `[]` (array kosong).

---

### 3. UPDATE FRONTEND — Ganti URL API (1 menit)

Buka `index.html`, cari baris:
```javascript
const API_BASE = 'https://catatkue-api.YOUR_SUBDOMAIN.workers.dev/api';
```
Ganti `YOUR_SUBDOMAIN` dengan subdomain Worker Anda (contoh: `catatkue-api.abc123.workers.dev/api`)

---

### 4. CLOUDFLARE PAGES — Frontend Hosting (3 menit)

1. Push `index.html` ke **GitHub Repository** baru (misal: `catatkue-app`)
2. Cloudflare Dashboard → **Workers & Pages** → **Pages** → **Connect to Git**
3. Pilih repo `catatkue-app` → **Begin setup**
   - **Project name**: `catatkue-app`
   - **Build command**: *(kosongkan)*
   - **Build output directory**: `/` (root)
4. **Save and Deploy**
5. Dapat URL: `https://catatkue-app.pages.dev`

---

### 5. (OPSIONAL) Custom Domain Gratis

- Cloudflare Pages → **Custom domains** → **Add custom domain**
- Bisa pakai domain gratis dari: **EU.org**, **pp.ua**, **us.kg**, atau subdomain sendiri

---

## ✅ Checklist Verifikasi

- [ ] Supabase tabel `produk`, `modal`, `konsinyasi` terbuat
- [ ] RLS policy "Allow all access" aktif
- [ ] Worker Secrets `SUPABASE_URL` & `SUPABASE_ANON_KEY` benar
- [ ] Worker test `/api/produk` balik `[]`
- [ ] `index.html` sudah pakai URL Worker yang benar
- [ ] Pages deploy sukses, buka `https://catatkue-app.pages.dev`
- [ ] Bisa tambah produk, catat modal, catat titipan, lihat dashboard

---

## 🔧 Troubleshooting

| Masalah | Solusi |
|---------|--------|
| `{"error":"Endpoint tidak ditemukan"}` | URL panggil harus pakai `/api/` prefix: `https://worker.workers.dev/api/produk` |
| CORS error | Worker sudah include header `Access-Control-Allow-Origin: *` |
| Data tidak tersimpan | Cek Supabase Logs (Dashboard → Logs → Database) |
| "Failed to fetch" | Pastikan Worker Secrets benar, Supabase project tidak di-pause |
| Data hilang refresh | Frontend sudah pakai `loadAllData()` dari server, bukan localStorage |

---

## 📝 Catatan Penting

1. **RLS Policy "Allow all"** hanya untuk demo. Untuk production, batasi pakai Supabase Auth + policy per user.
2. **Anon Key** aman diekspos di frontend (Supabase design), tapi Worker pakai Secret lebih aman.
3. **localStorage** tetap dipakai sebagai backup offline di frontend (`saveLocalBackup()`).
4. **Seed Data**: Klik tombol "Data Contoh" di header untuk isi data demo ke server.

---

## 🆘 Butuh Bantuan?

- Supabase Docs: https://supabase.com/docs
- Cloudflare Workers Docs: https://developers.cloudflare.com/workers/
- Cloudflare Pages Docs: https://developers.cloudflare.com/pages/