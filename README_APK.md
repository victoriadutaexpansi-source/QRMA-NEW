# Panduan Build APK QRMA 999 Lewat GitHub

Proyek ini sudah dilengkapi ikon aplikasi (`resources/android/mipmap-*` dan `public/*.png`), konfigurasi PWA, `capacitor.config.json`, filter USB OTG QRMA 999 (`VID 22024 / PID 2056`), serta workflow otomatis GitHub Actions (`.github/workflows/build-apk.yml`).

## Cara Membuat File `.apk`
1. Klik tombol **GitHub** untuk menghubungkan & mengirim (push) proyek ini ke repositori GitHub Anda.
2. Buka repositori tersebut di GitHub, lalu masuk ke tab **Actions**.
3. Workflow **Build Android APK** akan berjalan otomatis setiap kali ada `push` ke branch `main`/`master` (atau klik **Run workflow** secara manual).
4. Setelah selesai (tanda centang hijau), buka hasil build tersebut dan unduh artifact **QRMA-999-APK** yang berisi file `QRMA-999-debug.apk`.
5. Pasang file `.apk` di perangkat Android (aktifkan izin instal dari sumber tidak dikenal bila diminta).

## Catatan USB OTG
- Untuk komunikasi **USB OTG langsung menggunakan WebHID (`navigator.hid`)**, browser **Chrome di Android** mendukung koneksi langsung QRMA 999 saat aplikasi dibuka atau dipasang sebagai **PWA (Tambahkan ke Layar Utama)**.
- Build APK melalui Capacitor menyertakan izin USB Host dan filter perangkat QRMA 999 di `AndroidManifest.xml`; karena Android WebView standar tidak menyediakan `navigator.hid` secara bawaan, gunakan versi PWA di Chrome Android bila memerlukan akses WebHID langsung tanpa plugin native tambahan.
