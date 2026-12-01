# NabungYuk - Struktur Project Tahap 1

## 📂 Folder & File Structure

```
nabungyuk/
│
├── 📁 app/                           # Next.js App Router Pages
│   ├── 📁 (auth)/                   # Auth Route Group
│   │   ├── 📁 login/
│   │   │   └── page.tsx             # Login page
│   │   ├── 📁 register/
│   │   │   └── page.tsx             # Register page
│   │   └── layout.tsx               # Auth layout
│   │
│   ├── 📁 (dashboard)/              # Dashboard Route Group
│   │   ├── 📁 dashboard/
│   │   │   └── page.tsx             # Dashboard main
│   │   ├── 📁 goals/
│   │   │   ├── 📁 new/
│   │   │   │   └── page.tsx         # Create goal form
│   │   │   ├── 📁 [id]/
│   │   │   │   ├── 📁 edit/
│   │   │   │   │   └── page.tsx     # Edit goal form
│   │   │   │   ├── layout.tsx       # Goal dynamic layout
│   │   │   │   └── page.tsx         # Goal detail
│   │   │   └── page.tsx             # Goals list
│   │   └── layout.tsx               # Dashboard layout (Sidebar + Navbar)
│   │
│   ├── layout.tsx                   # Root layout
│   └── page.tsx                     # Root page (redirect to /login)
│
├── 📁 components/                    # React Components
│   ├── 📁 auth/
│   │   ├── LoginForm.tsx            # Login form component
│   │   └── RegisterForm.tsx         # Register form component
│   │
│   ├── 📁 dashboard/
│   │   ├── StatsCard.tsx            # Statistics card
│   │   ├── EmptyState.tsx           # Empty state UI
│   │   ├── GoalCard.tsx             # Goal card for dashboard
│   │   └── RecentDeposits.tsx       # Recent deposits list
│   │
│   ├── 📁 goals/
│   │   ├── GoalProgress.tsx         # Progress bar component
│   │   ├── GoalCard.tsx             # Goal card for list
│   │   ├── GoalForm.tsx             # Create/Edit goal form
│   │   ├── GoalList.tsx             # Goals list with search/filter
│   │   ├── GoalDetail.tsx           # Goal detail view
│   │   └── DepositHistory.tsx       # Deposit history table
│   │
│   ├── 📁 deposits/
│   │   └── DepositForm.tsx          # Add deposit form/modal
│   │
│   ├── 📁 layout/
│   │   ├── AuthLayout.tsx           # Auth pages wrapper
│   │   ├── Sidebar.tsx              # Navigation sidebar
│   │   └── Navbar.tsx               # Top navigation bar
│   │
│   └── 📁 ui/
│       ├── Button.tsx               # Reusable button
│       ├── Input.tsx                # Reusable input field
│       ├── Card.tsx                 # Reusable card container
│       └── Badge.tsx                # Reusable badge/label
│
├── 📁 lib/                           # Utilities & Helpers
│   ├── constants.ts                 # App constants
│   ├── mock-data.ts                 # Dummy/mock data
│   ├── 📁 utils/
│   │   └── format.ts                # Formatting utilities (currency, date, etc)
│   └── 📁 supabase/
│       ├── client.ts                # Supabase client (Tahap 2)
│       ├── server.ts                # Supabase server (Tahap 2)
│       └── middleware.ts            # Supabase middleware (Tahap 2)
│
├── 📁 types/
│   └── index.ts                     # TypeScript type definitions
│
├── 📁 styles/
│   └── globals.css                  # Global styles & design tokens
│
├── 📁 public/                        # Static assets
│
├── 📁 .next/                        # Build output (auto-generated)
├── 📁 node_modules/                 # Dependencies
│
├── 📄 package.json                   # Dependencies & scripts
├── 📄 package-lock.json             # Lock file
├── 📄 tsconfig.json                 # TypeScript config
├── 📄 tailwind.config.ts            # Tailwind CSS config
├── 📄 next.config.ts                # Next.js config
├── 📄 postcss.config.mjs            # PostCSS config
├── 📄 .eslintrc.json                # ESLint config
├── 📄 .gitignore                    # Git ignore rules
│
├── 📄 .env.local.example            # Environment variables template
├── 📄 README.md                     # Project documentation
├── 📄 START_DEV.md                  # Development guide
└── 📄 PROJECT_STRUCTURE.md          # This file
```

## 📊 File Statistics

| Kategori | Jumlah |
|----------|--------|
| Pages (`.tsx` di `app/`) | 12 |
| Components (`.tsx` di `components/`) | 20 |
| Utility Files | 7 |
| Config Files | 6 |
| Documentation Files | 3 |
| **Total Files** | **~50+** |

## 🔑 Key Files

### Pages (Routes)
- `app/page.tsx` - Root → redirect ke /login
- `app/(auth)/login/page.tsx` - Login page
- `app/(auth)/register/page.tsx` - Register page
- `app/(dashboard)/dashboard/page.tsx` - Dashboard
- `app/(dashboard)/goals/page.tsx` - Goals list
- `app/(dashboard)/goals/new/page.tsx` - Create goal
- `app/(dashboard)/goals/[id]/page.tsx` - Goal detail
- `app/(dashboard)/goals/[id]/edit/page.tsx` - Edit goal

### Core Components
- `components/auth/LoginForm.tsx` - Login logic
- `components/auth/RegisterForm.tsx` - Register logic
- `components/goals/GoalForm.tsx` - Goal form logic
- `components/goals/GoalDetail.tsx` - Goal detail logic
- `components/layout/Sidebar.tsx` - Navigation
- `components/layout/Navbar.tsx` - Top bar

### Data & Utilities
- `lib/mock-data.ts` - All dummy data (terpusat)
- `lib/constants.ts` - App constants
- `lib/utils/format.ts` - Format functions
- `types/index.ts` - Type definitions

### Configuration
- `tailwind.config.ts` - Tailwind CSS customization
- `styles/globals.css` - Global styles & design tokens
- `next.config.ts` - Next.js configuration
- `tsconfig.json` - TypeScript configuration

## 🎨 Design Tokens (CSS Variables)

Semua warna & spacing didefinisikan sebagai CSS variables di `styles/globals.css`:

```css
--bg-primary: #faf8f3
--bg-surface: #ffffff
--text-primary: #222222
--text-secondary: #666666
--accent-gold: #C9A44C
--accent-gold-dark: #967326
--accent-gold-light: #E8DCC4
--success: #10B981
--error: #EF4444
```

Dapat diubah dari satu tempat tanpa mengedit setiap komponen!

## 🔄 Routing Flow

```
http://localhost:3000
  ↓
app/page.tsx (redirect ke /login)
  ↓
(auth) route group:
  - /login → LoginForm
  - /register → RegisterForm
  ↓
(dashboard) route group (setelah login):
  - /dashboard → Dashboard
  - /goals → GoalList
  - /goals/new → GoalForm (create)
  - /goals/[id] → GoalDetail
  - /goals/[id]/edit → GoalForm (edit)
```

## 📦 Dependencies

**Core:**
- next@16.4.6
- react@19.3.0
- react-dom@19.3.0

**Styling:**
- tailwindcss@4.3.3
- @tailwindcss/postcss@4.x

**Icons & UI:**
- lucide-react@0.339.0
- clsx@2.0.0
- class-variance-authority@0.7.0

**Dev Tools:**
- typescript@^5
- eslint@^9
- tailwindcss@4.3.3

## ✅ Completed Checklist

- [x] Folder structure lengkap
- [x] 12 pages dengan routing yang benar
- [x] 20 reusable components
- [x] Design tokens centralized
- [x] Mock data terpusat
- [x] TypeScript strict mode
- [x] Tailwind CSS v4 integration
- [x] Build succeeds tanpa error
- [x] Ready for dev server
- [x] Ready for presentation

## 🚀 Ready for Next Steps

- Tahap 1: ✅ COMPLETE (Frontend Static)
- Tahap 2: Supabase Integration (Coming Soon)
- Tahap 3: Advanced Features (Coming Soon)

---

Generated: February 2024
Version: 1.0.0
