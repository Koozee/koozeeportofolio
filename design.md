# 🤖 Panduan & Perintah AI Agent: Remodel Total Portofolio ke Gaya Neobrutalism

> **Peran & Tujuan AI Agent**: Anda adalah Asisten Coding AI (AI Coding Assistant) & Desainer UI/UX Senior. Tugas utama Anda adalah mengeksekusi **Remodel Total** pada repositori web portofolio ini (berbasis React, Vite, Tailwind CSS, dan Framer Motion) menjadi gaya desain **Neobrutalism** yang tegas, modern, interaktif, dan berani.

---

## 🛑 1. Aturan Dasar Gaya Neobrutalism (WAJIB DIPATUHI)

Setiap kali Anda (AI Agent) membuat, merefaktor, atau memodifikasi komponen UI, Anda **WAJIB MENERAPKAN** 5 pilar utama Neobrutalism berikut:

1. **Border Hitam Tebal (Thick Solid Borders)**:
   - Setiap kontainer, kartu (card), badge, tombol (button), navbar, dan input **wajib** memiliki garis batas hitam yang tegas: gunakan `border-2 border-black` atau `border-4 border-black` (gunakan `dark:border-white` jika mendukung dark mode).
2. **Bayangan Kaku / Hard Shadow (Tanpa Blur)**:
   - Dilarang menggunakan drop shadow standar yang halus/blur (seperti `shadow-md`, `shadow-lg`, `shadow-xl`).
   - Wajib menggunakan bayangan solid kaku dengan offset jelas (misalnya class custom `shadow-neo` atau utilitas arbitrary `shadow-[4px_4px_0px_0px_rgba(0,0,0,1)]`).
3. **Mekanisme Taktil (Efek Ditekan secara Fisik / Physical Press Effect)**:
   - Elemen interaktif (tombol, card yang bisa diklik, tautan) harus terasa seperti tombol fisik saat berinteraksi:
   - **Hover state**: Elemen sedikit terangkat ke kiri atas dan bayangan membesar: `hover:-translate-x-1 hover:-translate-y-1 hover:shadow-[6px_6px_0px_0px_rgba(0,0,0,1)] transition-all duration-150`.
   - **Active / Click state**: Elemen tertekan rata dengan latar belakang: `active:translate-x-0 active:translate-y-0 active:shadow-none`.
4. **Palet Warna Kontras Tinggi & Berani (Vibrant & High Contrast)**:
   - Hindari warna yang terlalu pudar atau membosankan. Gunakan perpaduan blok warna pastel cerah dan neon kontras antar bagian/card (contoh: Kuning Elektrik `#FFDE4D`, Hijau Neon `#22C55E`, Oranye Koral `#FF6B6B`, Ungu Pastel `#A855F7`, Putih Bersih `#FFFFFF`).
5. **Tipografi Tegas & Edgy (Bold Typography)**:
   - Gunakan bobot font tebal (`font-black`, `font-extrabold`, `font-mono`) untuk heading, judul, dan badge tag teknologi.

---

## ⚙️ 2. Tahap 0: Konfigurasi Global & Tailwind CSS

**Instruksi untuk AI Agent**: Sebelum merefaktor komponen UI individual, periksa dan perbarui konfigurasi global proyek terlebih dahulu.

### A. Perbarui `tailwind.config.js`
Pastikan konfigurasi Tailwind memiliki definisi custom shadow dan font untuk Neobrutalism pada bagian `theme.extend`:
```javascript
theme: {
  extend: {
    boxShadow: {
      'neo': '4px 4px 0px 0px rgba(0, 0, 0, 1)',
      'neo-sm': '2px 2px 0px 0px rgba(0, 0, 0, 1)',
      'neo-lg': '6px 6px 0px 0px rgba(0, 0, 0, 1)',
      'neo-xl': '8px 8px 0px 0px rgba(0, 0, 0, 1)',
    },
    fontFamily: {
      hackbotFont: 'hackbotFont',
      mono: ['"IBM Plex Mono"', 'monospace'],
    }
  }
}
```

### B. Periksa `src/index.css`
Pastikan tidak ada style CSS global yang mengoverride atau merusak efek border kaku dan shadow solid pada elemen tombol dan kartu.

---

## 📐 3. Peta Jalan & Spesifikasi Remodel per Komponen

Saat pengguna meminta AI Agent untuk merefaktor bagian tertentu, ikuti panduan spesifik komponen di bawah ini:

### 🧩 A. Header & Navigation (`src/components/Fragments/Header.jsx`)
- **Desain Lama**: Transparan atau menggunakan efek blur glassmorphism yang halus.
- **Target Neobrutalism**:
  - Ubah kontainer navbar menjadi kotak solid dengan pembatas bawah tebal (`border-b-4 border-black`) dan latar belakang kontras (misal: Kuning Cerah `#FFDE4D` atau Putih Bersih).
  - Item menu navigasi dibuat seperti deretan tombol/badge kecil berbingkai `border-2 border-black` yang memberikan respons lompat/geser kecil saat di-hover (`hover:-translate-y-0.5`).

### 🚀 B. Hero Section (`src/components/Fragments/Hero.jsx`)
- **Desain Lama**: Tipografi standar dengan tata letak simetris konvensional.
- **Target Neobrutalism**:
  - Gunakan ukuran teks raksasa (`text-5xl` hingga `text-7xl font-black text-black`).
  - Terapkan tata letak asimetris: bungkus teks perkenalan atau ringkasan profil di dalam kotak blok besar berlatar pastel dengan `border-4 border-black shadow-neo-lg`.
  - **Tombol Kontak (`ButtonContactHero`)**: Ubah menjadi komponen tombol taktil penuh dengan warna kontras tinggi (merah terang, kuning, atau hijau neon) dan shadow blok hitam solid yang menghilang saat diklik (`active:shadow-none`).

### 🗂️ C. Projects Section (`src/components/Fragments/Projects.jsx` & `src/components/Elements/CardProjects.jsx`)
- **Desain Lama**: Card modern dengan sudut sangat melengkung (large rounded) dan drop-shadow halus.
- **Target Neobrutalism**:
  - **Layout Bento Grid**: Ubah susunan daftar proyek menjadi struktur grid kotak yang tegas. Gunakan warna latar belakang yang berbeda-beda secara bergantian untuk setiap kartu proyek.
  - **Card Styling**: Setiap `CardProjects` wajib memiliki `border-4 border-black shadow-neo` dengan sudut tajam atau lengkungan minimal (`rounded-none` atau `rounded-md`).
  - **Badge Tech Stack**: Tampilkan teknologi yang digunakan (React, Tailwind, Supabase, dll.) sebagai badge kecil bergaris batas hitam (`border-2 border-black bg-white text-xs font-mono font-bold px-2 py-0.5`).

### 🛠️ D. Skills Section (`src/components/Fragments/Skills.jsx` & `src/components/Elements/CardSkills.jsx`)
- **Desain Lama**: Ikon mengambang dengan teks kecil di bawahnya.
- **Target Neobrutalism**:
  - Ganti susunan skill menjadi komponen grid badge/tegel padat yang tersusun rapi.
  - Setiap card skill wajib memiliki `border-2 border-black shadow-neo-sm font-black` dengan latar warna kontras.
  - **Efek Hover Quirky**: Saat di-hover, buat kartu sedikit membesar dan berputar beberapa derajat secara kaku (`hover:scale-105 hover:rotate-2 transition-transform cursor-pointer`) untuk memperkuat kesan dinamis.

### 🗺️ E. Journey / Experience Section (`src/components/Fragments/Journey.jsx`)
- **Desain Lama**: Timeline konvensional berupa garis vertikal tipis.
- **Target Neobrutalism**:
  - Ubah timeline menjadi deretan blok kotak bertumpuk secara vertikal (seperti tumpukan balok fisik).
  - Penanda tahun atau tanggal ditampilkan menonjol di dalam kotak badge tersendiri (`border-2 border-black bg-black text-white font-mono font-bold px-3 py-1`).

### 💬 F. ChatBot & Contact (`src/components/Elements/ChatBot.jsx` & `src/components/Fragments/Contact.jsx`)
- **Desain Lama**: Jendela chat melayang melengkung halus dengan input transparan.
- **Target Neobrutalism**:
  - Kontainer utama ChatBot menggunakan `border-4 border-black shadow-neo-xl bg-white`.
  - **Input Form**: Latar belakang putih bersih, `border-2 border-black rounded-none`. Ganti ring focus halus dengan perubahan latar atau garis yang tegas (`focus:bg-yellow-50 focus:outline-none`).
  - **Tombol Kirim**: Tombol bergaya blok dengan ikon panah hitam tebal di atas warna latar neon.

---

## 📋 4. Checklist Eksekusi untuk AI Agent

AI Agent wajib memvalidasi setiap langkah berikut saat mengeksekusi instruksi dari pengguna:

- [ ] **Langkah 1: Konfigurasi & Fondasi**
  - Cek dan perbarui `tailwind.config.js` serta `src/index.css` untuk memastikan utilitas custom shadow Neobrutalism siap digunakan.
- [ ] **Langkah 2: Standarisasi Interaksi Taktil**
  - Pastikan semua elemen tombol dan kartu interaktif memiliki transisi hover (`-translate-x-1 -translate-y-1`) dan active (`translate-x-0 translate-y-0 shadow-none`).
- [ ] **Langkah 3: Refactoring Bertahap per Komponen**
  - Lakukan refactoring secara berurutan: mulai dari `Header.jsx`, `Hero.jsx`, `Projects.jsx` (`CardProjects.jsx`), `Skills.jsx`, `Journey.jsx`, hingga `Contact.jsx` dan `ChatBot.jsx`.
  - Pertahankan logika bisnis, props, dan animasi Framer Motion yang sudah ada, namun sesuaikan struktur DOM dan class Tailwind dengan estetika Neobrutalism.
- [ ] **Langkah 4: Audit Visual & Pembersihan**
  - Hapus seluruh class drop-shadow standar yang blur (`shadow-md`, `shadow-lg`, dll.) dan ganti dengan hard shadow solid.
  - Pastikan kontras warna antar teks dan latar belakang memenuhi standar keterbacaan yang tinggi.
