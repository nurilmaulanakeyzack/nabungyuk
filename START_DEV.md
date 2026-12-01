# Cara Menjalankan NabungYuk Development Server

## ⚡ Quick Start

Buka PowerShell atau Terminal di folder `D:\MYWEBSITE\nabungyuk` dan jalankan:

```powershell
npm run dev
```

Server akan berjalan di **http://localhost:3000**

## 📱 Akses Halaman

Setelah server berjalan, buka browser dan akses:

| Halaman | URL |
|---------|-----|
| Login | http://localhost:3000/login |
| Register | http://localhost:3000/register |
| Dashboard | http://localhost:3000/dashboard |
| Goals List | http://localhost:3000/goals |
| New Goal | http://localhost:3000/goals/new |
| Goal Detail | http://localhost:3000/goals/goal_001 |

## 🧪 Testing Login

Gunakan data dummy apapun:
- **Email**: user@example.com (atau apapun)
- **Password**: password (atau apapun minimal 6 karakter)

Klik "Masuk" → akan redirect ke `/dashboard` setelah delay 1.5 detik

## 🛑 Stop Server

Tekan `Ctrl + C` di terminal

## 🔧 Troubleshooting

### Port 3000 Sudah Terpakai

```powershell
npm run dev -- -p 3001
```

### Module Not Found Error

```powershell
npm install
npm run dev
```

### TypeScript/Lint Error

```powershell
npm run type-check
```

## 📦 Build untuk Production

```powershell
npm run build
npm start
```

---

**Happy coding!** 🚀
