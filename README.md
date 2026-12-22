# Our Story — Website Ucapan Spesial Bertema Spotify

Website ucapan mobile-first bergaya aplikasi Spotify (HTML5, Tailwind CSS CDN, JavaScript vanilla, Lucide Icons, dan `canvas-confetti`).

## Struktur Folder

- `index.html` — Layout 3 tab (`Diputar`, `Playlist`, `Wrapped`), navigasi bawah, modal mode surat & Edit Nama, serta meta tag Open Graph.
- `css/style.css` — Palet Spotify, gradasi ambient dinamis per track, equalizer, slider audio, dan optimasi sentuh mobile.
- `js/app.js` — Satu objek `CONFIG` di bagian atas untuk semua personalisasi, audio engine (`<audio>` lokal + fallback lo-fi Web Audio API), lirik sinkron, confetti, dan `localStorage`.
- `assets/images/` — Foto sampul playlist, 4 track, Wrapped, dan gambar preview WhatsApp (`og-preview.jpg`).
- `assets/audio/` — File `.mp3` lokal (`track-1.mp3` s/d `track-4.mp3`).

## Cara Personalisasi (Tanpa Edit Kode — Langsung dari Web)

Klik tombol **`Edit`** di pojok kanan atas tab **Diputar** untuk mengubah:
- **Tab `Profil`**: Nama pacar, nama kamu, momen (`Anniversary` / `Ulang Tahun` / `Ucapan Sayang`), tanggal jadian, nomor WhatsApp, judul & deskripsi playlist.
- **Tab `Ucapan`**: Judul & isi surat/lirik semua 4 track (1 baris = 1 kalimat, mendukung `{{partnerName}}`, `{{senderName}}`, `{{moment}}`), teks kartu **Wrapped** (`Top Mood`, `Top Activity`, caption), dan 3 **Voucher Kencan**.
- **Tab `Foto`**: Ganti 6 foto sampul (`Playlist`, `Track 1–4`, `Wrapped`) lewat upload langsung (otomatis dikompres `640×640` & disimpan di IndexedDB browser) atau tempel **Link URL foto**.

*(Catatan: teks & foto upload yang diubah lewat web tersimpan di browser perangkat tersebut — cocok untuk preview cepat. Untuk dibagikan permanen ke HP pacar melalui GitHub Pages, ubah teks di objek `CONFIG` pada `js/app.js` dan timpa file foto di `assets/images/`, atau gunakan Link URL foto.)*

### Edit Langsung Lewat Kode (Untuk Versi Final / Deploy)

1. Buka `js/app.js` dan edit bagian **`CONFIG`** di paling atas (`partnerName`, `senderName`, `moment`, `startDate`, `whatsappNumber`, teks lirik/surat tiap track, voucher kencan, dan kartu Wrapped).
2. Ganti gambar placeholder di `assets/images/` dengan foto kalian (pertahankan nama filenya agar tidak perlu ubah kode).
3. *(Opsional)* Atur musik latar melalui salah satu cara di bawah ini.

## Cara Memasukkan Musik Latar Sendiri (Untuk Pembeli)

Tersedia **3 cara** (diatur lewat `allowCustomMusic: true` di `CONFIG`):

1. **Upload langsung dari HP/laptop (tombol `Musik` di tab Diputar)**
   - Pilih `.mp3`, `.m4a`, `.wav`, atau `.ogg`, lalu pilih mode **Semua Track** (1 lagu latar terus menyala di semua surat) atau **Per Track** (beda lagu tiap track).
   - File tersimpan di **IndexedDB browser perangkat tersebut** sehingga aman untuk file besar & tetap ada saat di-refresh. *(Cocok untuk preview di perangkat sendiri; tidak otomatis ikut pindah ke HP pacar.)*
2. **Tempel Link Audio Langsung (`.mp3` URL)**
   - Tempel URL audio publik (`https://.../lagu.mp3`) di modal **Musik**, lalu klik **Pakai Link Audio**.
   - Klik **Salin Link Berbagi dengan Musik Ini** untuk mendapatkan link dengan parameter `?audio=...` — saat pacar membuka link tersebut di HP-nya, musik langsung ikut terputar!
3. **File statis di repository (`assets/audio/`)**
   - Masukkan `track-1.mp3` s/d `track-4.mp3` ke folder `assets/audio/`, lalu ubah `enableLocalAudio: true` di `js/app.js`.

## Deploy Gratis ke GitHub Pages

1. Buat repository baru di GitHub (contoh: `our-story`), pilih **Public**.
2. Upload seluruh isi folder ini (`index.html`, `css/`, `js/`, `assets/`) ke root repository (atau `git push` ke branch `main`).
3. Buka **Settings → Pages → Build and deployment → Source: Deploy from a branch**, pilih branch `main` dan folder `/ (root)`, lalu klik **Save**.
4. Tunggu 1–2 menit hingga link `https://<username>.github.io/<nama-repo>/` aktif.
5. **Agar thumbnail link tampil di WhatsApp:** buka `index.html`, ubah `<meta property="og:image">` dan `<meta name="twitter:image">` menjadi URL lengkap:
   `https://<username>.github.io/<nama-repo>/assets/images/og-preview.jpg`
   lalu commit & push ulang.
