# CatatKue • Stok dan foto

Untuk instalasi lama, cadangkan database dan jalankan stok.sql sekali di SQL Editor Supabase. Instalasi baru perlu menjalankan supabase-schema.sql lebih dahulu. Uji di staging. Skema awal mengizinkan akses publik untuk demo. Batasi akses sesuai pengguna sebelum memakai data pribadi.

Perbarui Cloudflare Worker dengan worker/index.js, pertahankan variabel lingkungan, lalu deploy index.html ke Pages. Periksa API_BASE untuk lingkungan tujuan. Jangan unggah folder pengujian ke Pages.

## Uji penerimaan

1. Di Produk, buat Sate pentol ayam. Cek gambar otomatis, coba unggah foto dan simpan. Muat ulang untuk memeriksa hasil.
2. Pilih + Stok, beli 12 pcs × Rp1.200. Cek pengeluaran Rp14.400 dan stok 12. Jangan catat ulang pengeluaran yang sama secara manual.
3. Titipkan 8 pcs belum lunas. Stok tersisa 4. Titipan baru 5 pcs harus ditolak.
4. Lunasi dengan sisa 2. Stok menjadi 6. Simpan ulang dan cek jumlah tetap 6.
5. Menghapus pembelian yang membuat stok negatif harus gagal. Hapus titipan untuk memulihkan 12, kemudian hapus pembelian agar stok kembali 0.

Pelacakan dimulai pada pembelian pertama sesuai urutan input. Transaksi lama tidak mengubah saldo. Harga beli hanya memengaruhi pengeluaran, analisa margin tetap memakai harga modal master. Foto disimpan sebagai JPEG persegi 320 px di tabel produk.

Jalankan node check.cjs untuk simulasi logika. Untuk uji browser di lingkungan dengan Playwright dan Chromium terpasang jalankan node test.cjs. Uji ini memakai API simulasi tanpa stylesheet eksternal.
