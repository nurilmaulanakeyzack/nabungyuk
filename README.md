# NabungYuk - Savings Goal Tracker

Aplikasi web modern untuk melacak target tabungan Anda dengan antarmuka yang elegan dan responsif.

## 🎯 Fitur Tahap 1

- ✅ Autentikasi UI (Login & Register)
- ✅ Dashboard dengan statistik ringkasan
- ✅ Manajemen Goal (Buat, Edit, Lihat, Hapus)
- ✅ Tracking Setoran dengan riwayat
- ✅ Progress Visualization
- ✅ Rekomendasi tabungan bulanan & mingguan
- ✅ Responsive design (Mobile, Tablet, Desktop)
- ✅ Modern UI dengan desain premium

## 🛠️ Tech Stack

- **Framework**: Next.js 16 (App Router) dengan Turbopack
- **Language**: TypeScript
- **Styling**: Tailwind CSS 4
- **Icons**: Lucide React
- **UI Utils**: clsx, class-variance-authority

## 📋 Requirement

- Node.js 18+ 
- npm atau yarn

## 🚀 Cara Menjalankan

### 1. Install Dependencies

```bash
npm install
```

### 2. Jalankan Development Server

```bash
npm run dev
```

Buka browser ke `http://localhost:3000`

### 3. Build untuk Production

```bash
npm run build
npm start
```

## 📂 Struktur Project

```
nabungyuk/
├── app/                    # Next.js App Router
│   ├── (auth)/            # Auth route group
│   ├── (dashboard)/       # Dashboard route group
│   ├── layout.tsx
│   └── page.tsx
├── components/            # Reusable React components
│   ├── auth/
│   ├── dashboard/
│   ├── goals/
│   ├── deposits/
│   ├── layout/
│   └── ui/
├── lib/                   # Utility functions & helpers
│   ├── constants.ts
│   ├── mock-data.ts
│   ├── utils/format.ts
│   └── supabase/          # Siap untuk Tahap 2
├── types/                 # TypeScript definitions
├── styles/                # Global styles & tokens
├── public/                # Static assets
└── package.json
```

## 📝 Pages

| URL | Deskripsi |
|-----|-----------|
| `/login` | Halaman login |
| `/register` | Halaman register |
| `/dashboard` | Dashboard utama |
| `/goals` | Daftar semua goal |
| `/goals/new` | Form buat goal baru |
| `/goals/[id]` | Detail goal |
| `/goals/[id]/edit` | Form edit goal |

## 🎨 Design System

**Palet Warna:**
- Primary Gold: `#C9A44C`
- Dark Gold: `#967326`
- Light Gold: `#E8DCC4`
- Primary Text: `#222222`
- Secondary Text: `#666666`
- Background: `#faf8f3`
- Surface: `#ffffff`

Semua warna dapat disesuaikan melalui CSS variables di `styles/globals.css`

## 📊 Data Dummy

Data dummy tersentralisasi di `lib/mock-data.ts`:
- 1 user (Rudi Hartono)
- 3 goals (2 active, 1 completed)
- 5 deposits

## ✅ Testing Checklist

- [ ] Server berjalan di `http://localhost:3000`
- [ ] Login dengan validasi form
- [ ] Register dengan password match
- [ ] Dashboard menampilkan stats & goals
- [ ] Goals list dengan search & filter
- [ ] Goal detail dengan rekomendasi
- [ ] Form create/edit goal
- [ ] Responsive design di semua ukuran

## 🔄 Tahap Berikutnya (Tahap 2)

Tahap 2 akan mengintegrasikan:
- Supabase Authentication
- Supabase Database
- Real API calls
- Session management

Semua struktur kode & design sudah siap untuk integrasi.

## 📧 Presentasi

Siap dipresentasikan untuk penilaian kuliah Pemrograman Framework

---

**Version**: 1.0.0 (Tahap 1 - Frontend Static)  
**Last Updated**: February 2024
