# Trading Journal

Jurnal trading ringan (XAUUSD, forex, crypto, indeks). Mendukung akun USD, cent (USC), dan backtest.
Berjalan penuh di browser, tanpa server dan tanpa instalasi.

## File
| File | Isi |
|---|---|
| index.html | Kerangka halaman |
| style.css | Seluruh tampilan |
| app.js | Logika, perhitungan, dan layar |
| db.js | Penyimpanan data (localStorage di browser) |
| manifest.json, sw.js, icon-*.png | Agar bisa dipasang seperti aplikasi dan jalan offline |
| contoh_Trading_Journal.csv | Contoh format CSV (baris DUMMY) |

## Pasang di GitHub Pages
1. Buat repository baru di github.com, misalnya `trading-journal` (Public).
2. Add file > Upload files. Unggah semua file di folder ini (bukan zip), lalu Commit.
3. Settings > Pages > Build and deployment: Source = Deploy from a branch, Branch = `main`, folder `/ (root)`. Simpan.
4. Tunggu 1 sampai 2 menit. Alamatnya: `https://NAMA-GITHUB.github.io/trading-journal/`
5. Buka di Chrome HP, menu titik tiga > Pasang aplikasi (atau Tambahkan ke layar utama).

## Data
- Disimpan di localStorage browser, terpisah per jurnal (Live, Cent, Backtest) dan per alamat situs.
- Tidak ada server. Menghapus data Chrome menghapus jurnal. Cadangkan rutin lewat Statistik > Backup (Unduh CSV).
- Pindah HP atau browser: unduh CSV di yang lama, lalu buka CSV itu di yang baru.
- Pembaruan kode di GitHub tidak menghapus data, selama alamat situs sama.

## Catatan
- Jangan ubah nama file tanpa mengubah `index.html` dan `sw.js`.
- Setelah memperbarui file, naikkan `V='tj-v1'` di `sw.js` (misalnya `tj-v2`) agar HP memuat versi baru.
- Perhitungan P/L otomatis tidak memasukkan spread, komisi, dan swap. Isi kolom P/L dari MT5 untuk angka yang akurat.
