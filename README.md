# Personal Portfolio Website — Salman

> Portofolio web personal responsif dengan dukungan tema gelap/terang, navigasi *full-screen snap*, dan animasi *infinite skills marquee*.

[![Live Demo](https://img.shields.io/badge/Demo-Live%20Website-7c5cff?style=for-the-badge&logo=googlechrome&logoColor=white)](https://salmanhafizh.github.io/)
[![GitHub license](https://img.shields.io/badge/License-MIT-blue?style=for-the-badge)](LICENSE)

---

## Studi Kasus: Masalah & Solusi

### 1. Latar Belakang & Masalah
Sebagai mahasiswa Rekayasa Perangkat Lunak Aplikasi (RPLA) Telkom University yang sedang menargetkan studi lanjut (S1 Taiwan) dan karier profesional di bidang rekayasa perangkat lunak (Software Engineer di Jepang), kehadiran online (*personal branding*) yang kredibel sangat krusial. Portofolio sebelumnya belum merefleksikan identitas profesional terkini dan belum dioptimalkan untuk pengalaman pengguna lintas perangkat (mobile & desktop).

### 2. Solusi yang Diterapkan
- **Pengalaman Interaktif (UX)**: Mengimplementasikan sistem navigasi *full-screen scroll snap* (`scroll-snap-type: y mandatory`), memastikan setiap bagian utama (Hero, Tentang, Keahlian, Kontak) tampil penuh dan fokus pada satu layar.
- **Dual Theme Support (Light / Dark Mode)**: Menyediakan tombol toggle tema dengan vektor SVG modern yang secara dinamis menyimpan preferensi pengguna via `localStorage` dan mendeteksi preferensi sistem (`prefers-color-scheme`).
- **Showcase Keahlian Dinamis**: Membangun *infinite marquee slider* CSS murni dengan efek *mask-gradient fade* yang otomatis berhenti (*pause*) saat kursor diarahkan (*hover*).
- **Aksesibilitas & Standar Web**: Menggunakan markup semantik HTML5, meta tag Open Graph untuk preview media sosial, serta format tautan langsung ke Email, WhatsApp, GitHub, LinkedIn, dan Instagram.

### 3. Hasil
Situs web statis berkinerja tinggi, ringan, dan cepat dimuat tanpa ketergantungan library/framework eksternal (*zero-dependency*), yang siap digunakan sebagai referensi CV dan aplikasi beasiswa/karier.

---

## Teknologi yang Digunakan

| Kategori | Teknologi |
| :--- | :--- |
| **Markup & Semantics** | HTML5, Semantic Elements, Open Graph Tags |
| **Styling & Design** | CSS3 (Custom Variables `:root`, Flexbox, Grid, Keyframe Animations, CSS Scroll-Snap) |
| **Scripting** | JavaScript Modern (ES6+, DOM Manipulation, LocalStorage API) |
| **Hosting & CI/CD** | GitHub Pages |
| **Design Typography** | Google Fonts (Poppins), Minimalist Vector SVGs |

---

## Cara Menjalankan Proyek Secara Lokal

Tidak memerlukan instalasi package manager atau build tool (Node.js/npm). Cukup jalankan langkah berikut:

### 1. Kloning Repositori
```bash
git clone https://github.com/Salmanhafizh/Salmanhafizh.github.io.git
cd Salmanhafizh.github.io
```

### 2. Buka di Browser
- **Cara 1 (Langsung)**: Klik ganda file `index.html` untuk langsung membukanya di browser favoritmu.
- **Cara 2 (Local Server dengan Python)**:
  ```bash
  python -m http.server 8000
  ```
  Kemudian akses di browser melalui: `http://localhost:8000`
- **Cara 3 (VS Code Live Server)**: Klik kanan pada `index.html` lalu pilih **Open with Live Server**.

---

## Struktur Direktori

```text
Salmanhafizh.github.io/
├── asset/
│   └── css/
│       └── style.css            # Desain styling, variabel tema, animasi marquee
├── login-telkom/                # Lab: web app login + dashboard (auth demo localStorage)
│   ├── index.html               # Form masuk & daftar
│   ├── dashboard.html           # Dashboard fungsional (ringkasan, tugas, pengaturan)
│   ├── app.js                   # Logika login, daftar, sesi, dan helper bersama
│   ├── dashboard.js             # Logika dashboard (tugas, profil, ubah password)
│   └── style.css                # Styling halaman auth & dashboard
├── index.html                   # Halaman utama portofolio
└── README.md                    # Dokumentasi repositori
```

---

## Kontak & Profil

- **Nama**: Salman
- **Peran**: Full-Stack Software Engineer & AI Enthusiast
- **Pendidikan**: D3 Rekayasa Perangkat Lunak Aplikasi (RPLA), Telkom University
- **Sertifikasi**: BNSP Associate Data Scientist
- **Email**: [hfzslmnhaq2@gmail.com](mailto:hfzslmnhaq2@gmail.com)
- **WhatsApp**: [+62 895-6102-67474](https://wa.me/62895610267474)
- **LinkedIn**: [Salman Hafizh](https://www.linkedin.com/in/salmanhafizh01)
- **Instagram**: [@salmn.hfizh](https://instagram.com/salmn.hfizh)
- **GitHub**: [@salmanhafizh](https://github.com/salmanhafizh)
