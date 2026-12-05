-- ==========================================
-- SUPABASE SCHEMA UNTUK CATATKUE
-- Jalankan di Supabase Dashboard → SQL Editor → Run
-- ==========================================

-- 1. TABEL PRODUK (Master Gorengan/Kue)
CREATE TABLE produk (
  id TEXT PRIMARY KEY,
  nama TEXT NOT NULL,
  harga_modal INTEGER NOT NULL DEFAULT 0,
  harga_jual INTEGER NOT NULL DEFAULT 0,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- 2. TABEL MODAL (Pengeluaran Bahan Baku)
CREATE TABLE modal (
  id TEXT PRIMARY KEY,
  nama TEXT NOT NULL,
  kategori TEXT NOT NULL,
  tanggal DATE NOT NULL,
  nominal INTEGER NOT NULL,
  catatan TEXT,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- 3. TABEL KONSINYASI (Titip Jual ke Warung)
CREATE TABLE konsinyasi (
  id TEXT PRIMARY KEY,
  warung TEXT NOT NULL,
  tanggal DATE NOT NULL,
  produk_id TEXT REFERENCES produk(id),
  produk_nama TEXT NOT NULL,
  harga_jual INTEGER NOT NULL,
  titip INTEGER NOT NULL,
  sisa INTEGER NOT NULL DEFAULT 0,
  status TEXT NOT NULL DEFAULT 'Belum Lunas' CHECK (status IN ('Belum Lunas', 'Lunas')),
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- ==========================================
-- ENABLE ROW LEVEL SECURITY (RLS)
-- ==========================================
ALTER TABLE produk ENABLE ROW LEVEL SECURITY;
ALTER TABLE modal ENABLE ROW LEVEL SECURITY;
ALTER TABLE konsinyasi ENABLE ROW LEVEL SECURITY;

-- ==========================================
-- POLICY: IZINKAN SEMUA OPERASI (UNTUK DEMO)
-- Catatan: Untuk production, batasi policy per user/auth
-- ==========================================
CREATE POLICY "Allow all access" ON produk FOR ALL USING (true) WITH CHECK (true);
CREATE POLICY "Allow all access" ON modal FOR ALL USING (true) WITH CHECK (true);
CREATE POLICY "Allow all access" ON konsinyasi FOR ALL USING (true) WITH CHECK (true);

-- ==========================================
-- INDEX UNTUK PERFORMA QUERY
-- ==========================================
CREATE INDEX idx_modal_tanggal ON modal(tanggal DESC);
CREATE INDEX idx_konsinyasi_tanggal ON konsinyasi(tanggal DESC);
CREATE INDEX idx_konsinyasi_status ON konsinyasi(status);
CREATE INDEX idx_konsinyasi_warung ON konsinyasi(warung);