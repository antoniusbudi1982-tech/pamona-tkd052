# 📊 Pamona TKD052 — Dashboard App (APK)

Aplikasi mobile untuk Dashboard Power BI Pamona TKD052.

---

## 🚀 Cara Build APK (Otomatis via GitHub)

### Langkah 1 — Buat akun & repo GitHub
1. Buka [github.com](https://github.com) → daftar / login
2. Klik **New repository**
3. Nama repo: `pamona-tkd052`
4. Pilih **Public** → klik **Create repository**

### Langkah 2 — Upload project ini
Di halaman repo yang baru dibuat, klik **uploading an existing file**, lalu upload semua file dari folder ini:
```
pamona-apk/
├── www/
│   └── index.html          ← dashboard utama
├── .github/
│   └── workflows/
│       └── build-apk.yml   ← otomasi build APK
├── capacitor.config.ts
├── package.json
├── .gitignore
└── README.md
```

### Langkah 3 — Tunggu build selesai
1. Setelah upload, GitHub otomatis menjalankan **Actions**
2. Klik tab **Actions** di repo Anda
3. Tunggu ±5–10 menit hingga centang hijau ✅

### Langkah 4 — Download APK
- Klik workflow yang selesai → scroll ke bawah → **Artifacts** → download `Pamona-TKD052-debug.apk`
- ATAU lihat tab **Releases** → download APK dari sana

### Langkah 5 — Install di HP Android
1. Pindahkan APK ke HP Android
2. **Pengaturan** → **Keamanan** → aktifkan **Sumber Tidak Dikenal** (Unknown Sources)
3. Buka file APK → **Install**
4. Aplikasi siap digunakan! 🎉

---

## ⚙️ Kustomisasi

### Ganti URL dashboard
Edit file `capacitor.config.ts`, uncomment bagian `server.url`:
```ts
server: {
  url: 'https://s.id/Pamona_TKD052',
  cleartext: true
}
```

### Ganti nama aplikasi
Edit `capacitor.config.ts` → ubah `appName`.

### Ganti ikon aplikasi
Ganti file di `android/app/src/main/res/mipmap-*/` setelah `cap add android` dijalankan.

---

## 📋 Info Teknis

| Komponen | Versi |
|----------|-------|
| Capacitor | 6.x |
| Android SDK | API 22+ |
| Node.js | 20.x |
| Java | 17 |

---

*Dibuat dengan ❤️ menggunakan Capacitor + Power BI*
