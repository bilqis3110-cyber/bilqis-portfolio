# Akane Sushi — Website Restoran Sushi

Website statis untuk restoran sushi bergaya Jepang mewah, bernuansa merah-putih bendera Jepang dengan motif ombak seigaiha, ditambah hitam (sumi) sebagai aksen. Hanya HTML, CSS, dan JavaScript — tanpa proses build.

## Menjalankan

Dari folder root repositori:

```powershell
python -m http.server 5520 --directory akane-sushi
```

Lalu buka http://localhost:5520.

## Isi halaman

- **Bilah atas merah** — sapaan いらっしゃいませ dan info omakase.
- **Hero** — judul, ajakan "Lihat Menu" / "Reservasi Meja", panel merah bermotif seigaiha dengan bendera Jepang (Hinomaru) yang berkibar dan foto nigiri.
- **Kategori** — lima kartu bergambar (Nigiri, Maki, Sashimi, Special Rolls, Minuman) yang langsung memfilter menu.
- **Menu (御品書き)** — bilah kategori dan pencarian yang menempel saat di-scroll, lalu daftar ringkas ala buku menu restoran dengan bingkai merah ganda: foto bundar kecil, nama, harga dengan garis titik, nama Jepang, porsi, label (Favorit, Pedas, Baru, Matang; untuk minuman Panas, Dingin, Beralkohol 21+), dan deskripsi dua baris. Dua kolom di desktop, satu kolom di HP.
- **Detail hidangan** — ketuk kartu untuk melihat porsi, bahan utama, tips chef, dan menambah ke pesanan.
- **Pesanan saya** — daftar pilihan dengan jumlah, subtotal, pajak 10% + layanan 5%, dan total. Tersimpan di browser (localStorage); tidak dikirim ke mana pun.
- **Omakase**, **Cerita**, **Kunjungi** (alamat, jam buka dengan status buka/tutup waktu Jakarta, reservasi), dan footer.

## File

- `index.html` — struktur halaman dan dialog
- `styles.css` — token warna & tipografi (Shippori Mincho B1 + Zen Kaku Gothic New), tata letak, responsif
- `script.js` — data menu, render, filter & pencarian, dialog, pesanan, animasi scroll
- `vendor/lenis.min.js` — smooth scroll [Lenis](https://github.com/darkroomengineering/lenis) (MIT)

## Mengubah menu

Semua hidangan ada di array `MENU` di bagian atas `script.js`:

| Field   | Arti                                                         |
| ------- | ------------------------------------------------------------ |
| `cat`   | `nigiri`, `maki`, `sashimi`, `special`, atau `drinks`        |
| `name`  | Nama hidangan; `jp` untuk nama dalam huruf Jepang            |
| `price` | Harga dalam Rupiah (`38000` → Rp 38.000)                     |
| `unit`  | Porsi, misalnya `2 pcs` atau `5 iris`                        |
| `desc`  | Deskripsi singkat                                            |
| `img`   | ID foto Unsplash (bagian setelah `photo-`)                   |
| `tags`  | `best` (Favorit), `spicy` (Pedas), `new` (Baru), `cooked` (Matang), `hot` (Panas), `iced` (Dingin), `alcohol` (Beralkohol 21+) |
| `fish`  | Bahan utama (atau bahan minuman) di detail hidangan          |
| `note`  | Tips chef di detail hidangan                                 |

Kategori (nama, kanji, deskripsi, foto kartu) diatur di `CATEGORIES`. Jumlah menu di hero dihitung otomatis dari `MENU`.

## Catatan

- Alamat, nomor telepon, dan email adalah contoh — ganti sebelum dipakai.
- Foto dimuat dari Unsplash. Untuk foto sendiri, simpan di folder `images/` dan ubah fungsi `imgUrl` di `script.js`.
- Bendera dibuat dari irisan kain selebar 6 px yang naik-turun bergantian; lebar bendera di CSS (`--fw`) harus kelipatan 6 agar tidak ada garis sambungan.
- Animasi (bendera berkibar, teks naik per kata, foto terbuka dari bawah, parallax, smooth scroll) otomatis dimatikan bila pengunjung mengaktifkan "reduce motion" di sistem operasinya.
