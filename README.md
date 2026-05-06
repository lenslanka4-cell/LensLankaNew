# Snapfind 🇱🇰

**Modern AI-Powered Wedding Vendor Discovery Platform | Sri Lanka's Premier Bridal Marketplace**

Snapfind is a comprehensive web application designed to streamline the wedding vendor discovery and booking process for couples in Sri Lanka. Built with Next.js 16 and React 19, it features a responsive Material Design 3 interface with full mobile and tablet support.

---

## 📁 Project Structure

```
snapfind/
├── app/                          # Next.js App Router
│   ├── (auth)/                   # Authentication routes (login, register)
│   ├── (public)/                 # Public-facing pages (vendors, search)
│   ├── (user)/                   # User dashboard & account pages
│   │   ├── dashboard/            # User journey overview
│   │   ├── bookings/             # Booking management
│   │   ├── favourites/           # Saved vendors
│   │   ├── messages/             # Vendor communication
│   │   ├── profile/              # Account settings
│   │   └── layout.tsx            # User layout with sidebar
│   ├── (vendor)/                 # Vendor-facing pages
│   ├── admin/                    # Admin panel
│   ├── globals.css               # Global styles & MD3 tokens
│   ├── layout.tsx                # Root layout
│   └── page.tsx                  # Landing page
├── components/
│   ├── layout/                   # Layout components
│   │   ├── Footer.tsx
│   │   ├── Header.tsx
│   │   └── UserSidebar.tsx
│   └── ui/                       # Reusable UI components
│       └── VendorCard.tsx
├── Backend/                      # Backend services & API
├── public/                       # Static assets
├── new design/                   # Design system references
├── package.json
├── next.config.ts
├── tailwind.config.ts
├── tsconfig.json
└── README.md
```

---

## 🚀 Features

- **Responsive Design**: Full mobile, tablet, and desktop support
- **Material Design 3**: Modern design system with custom tokens
- **User Dashboard**: Journey tracking, bookings, messages, favorites
- **Vendor Discovery**: Search and browse wedding vendors
- **Authentication**: Secure login and registration flows
- **Real-time Messaging**: Direct vendor communication
- **Booking Management**: Track and manage vendor reservations

---

## 🛠️ Tech Stack

- **Framework**: Next.js 16 (App Router)
- **UI**: React 19, Tailwind CSS 4
- **Animations**: Framer Motion (motion)
- **Icons**: Lucide React, Material Symbols
- **Language**: TypeScript 5
- **Styling**: PostCSS with Tailwind

---

## 📦 Getting Started

### Prerequisites
- Node.js 18+ 
- npm, yarn, pnpm, or bun

### Installation

```bash
# Clone the repository
git clone https://github.com/akilagimhana2005-cmyk/lankalens.git
cd snapfind

# Install dependencies
npm install

# Run development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### Available Scripts

| Command | Description |
|---------|-------------|
| `npm run dev` | Start development server |
| `npm run build` | Build for production |
| `npm run start` | Start production server |
| `npm run lint` | Run ESLint |

---

## 🎨 Design System

The project uses a custom Material Design 3 token system defined in `app/globals.css`:

- **Colors**: Primary, Secondary, Tertiary, Surface variants, Error
- **Typography**: Headline, Body, Label scales
- **Shadows**: Soft shadow utilities
- **Components**: Consistent spacing, borders, and states

---

## 📱 Responsive Breakpoints

| Breakpoint | Target |
|------------|--------|
| `sm` | 640px+ |
| `md` | 768px+ (Tablet) |
| `lg` | 1024px+ (Desktop) |
| `xl` | 1280px+ |

---

## 🌐 Deployment

The easiest way to deploy is using the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js).

```bash
npm run build
npm run start
```

---

## 📄 License

Private project. All rights reserved.

---

**Built with ❤️ for Sri Lankan couples planning their perfect day**
