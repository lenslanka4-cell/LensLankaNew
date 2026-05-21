# Snapfind 🇱🇰

**Modern AI-Powered Wedding Vendor Discovery Platform | Sri Lanka's Premier Bridal Marketplace**

Snapfind is a comprehensive web application designed to streamline the wedding vendor discovery and booking process for couples in Sri Lanka. Built with Next.js 16 and React 19, it features a responsive Material Design 3 interface with full mobile and tablet support.

---

## 📁 Project Structure

```
snapfind/
├── app/                          # Next.js App Router
│   ├── (auth)/                   # Authentication routes
│   │   └── login/                # Login & registration page
│   ├── (public)/                 # Public-facing pages
│   │   ├── vendors/              # Vendor listing & detail pages
│   │   ├── contact/              # Contact page
│   │   ├── testcomponent/        # Component testing lab
│   │   └── page.tsx              # Landing page
│   ├── (user)/                   # User dashboard & account
│   │   ├── dashboard/            # User journey overview
│   │   ├── bookings/             # Booking management
│   │   ├── favourites/           # Saved vendors
│   │   ├── messages/             # Vendor communication
│   │   ── profile/              # Account settings
│   ├── (vendor)/                 # Vendor-facing pages
│   │   ├── vendor/dashboard/     # Vendor analytics
│   │   ├── vendor/bookings/      # Booking management
│   │   ├── vendor/messages/      # Client communication
│   │   ├── vendor/profile/       # Vendor profile settings
│   │   └── vendor/packages/      # Service packages
│   ├── admin/                    # Admin panel
│   │   ├── (auth)/login/         # Admin login
│   │   └── (dashboard)/          # Admin management
│   │       ├── dashboard/        # Analytics overview
│   │       ├── users/            # User management
│   │       ├── vendors/          # Vendor management
│   │       ├── bookings/         # Booking oversight
│   │       ├── payments/         # Payment tracking
│   │       └── packages/         # Package management
│   ├── globals.css               # Global styles & MD3 tokens
│   ├── layout.tsx                # Root layout with transitions
│   └── page.tsx                  # Landing page
├── components/
│   ├── layout/                   # Layout components
│   │   ├── Header.tsx            # Public header with nav
│   │   ├── Footer.tsx            # Site footer
│   │   ├── UserSidebar.tsx       # User dashboard sidebar
│   │   ├── VendorSidebar.tsx     # Vendor dashboard sidebar
│   │   ├── AdminSidebar.tsx      # Admin sidebar (collapsible + mobile nav)
│   │   └── AdminHeader.tsx       # Admin top bar with search
│   └── ui/                       # Reusable UI components
│       ├── VendorCard.tsx        # Vendor listing card
│       ├── LoadingScreen.tsx     # Animated spinner overlay
│       ├── RootTransition.tsx    # Page transition wrapper
│       ├── Toast.tsx             # Notification toasts (4 types)
│       └── BookingModal.tsx      # Booking request modal
├── Backend/                      # Express + Mongoose API
├── public/                       # Static assets (logo, images)
├── new design/                   # Design system references
├── package.json
├── next.config.ts
├── tsconfig.json
└── README.md
```

---

## 🚀 Features

### Public Pages
- **Landing Page**: Hero section, featured vendors, testimonials carousel, newsletter signup
- **Vendor Discovery**: Filterable vendor grid with location, budget, style, and service filters
- **Vendor Profiles**: Detailed portfolios with masonry galleries, highlight videos, pricing, and booking
- **Contact Page**: Inquiry form with service selection

### User Dashboard
- **Dashboard**: Journey tracking with wedding planning timeline
- **Bookings**: View and manage vendor reservations
- **Favourites**: Save and compare preferred vendors
- **Messages**: Direct communication with vendors
- **Profile**: Account settings and preferences

### Vendor Dashboard
- **Analytics**: Booking stats, revenue overview, client engagement
- **Bookings**: Manage incoming requests and confirmations
- **Messages**: Communicate with potential clients
- **Profile**: Update portfolio, services, and pricing
- **Packages**: Create and manage service packages

### Admin Panel
- **Dashboard**: Platform analytics, user/vendor stats, revenue charts
- **User Management**: View, search, and manage user accounts
- **Vendor Management**: Approve, review, and manage vendor listings
- **Booking Oversight**: Monitor all platform bookings
- **Payment Tracking**: Revenue and transaction management
- **Package Management**: Platform-wide package configuration

### UI/UX Features
- **Page Transitions**: Smooth loading overlay on every route change
- **Toast Notifications**: Success, error, warning, and info alerts
- **Responsive Design**: Full mobile, tablet, and desktop support
- **Material Design 3**: Custom token system with dark mode support
- **Collapsible Sidebar**: Admin sidebar with icon-only rail mode
- **Mobile Bottom Nav**: Admin navigation on small screens

---

## 🛠️ Tech Stack

- **Framework**: Next.js 16 (App Router)
- **UI**: React 19, Tailwind CSS 4
- **Animations**: Framer Motion (motion)
- **Icons**: Material Symbols Outlined, Lucide React
- **Language**: TypeScript 5
- **Styling**: PostCSS with Tailwind
- **HTTP Client**: Axios
- **Backend**: Express 5 + Mongoose 9 (separate service)

---

## 📦 Getting Started

### Prerequisites
- Node.js 18+ 
- npm, yarn, pnpm, or bun

### Installation

```bash
# Clone the repository
git clone https://github.com/Akila-G05/lankalens.git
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
| `npm run lint` | Run ESLint (flat config) |

### Backend (separate)

```bash
cd Backend/Backend
npm start         # nodemon app.js on port 3001
```

Requires `MONGODB_URI` environment variable.

---

## 🎨 Design System

The project uses a custom Material Design 3 token system defined in `app/globals.css`:

- **Colors**: Primary, Secondary, Tertiary, Surface variants, Error
- **Typography**: Headline (xl/lg/md), Body (lg/md), Label (sm) scales
- **Spacing**: Gutter (24px), Unit (8px), Section Gap (80px/48px)
- **Shadows**: Soft shadow, editorial shadow, glass card, ambient shadow
- **Utilities**: Custom scrollbar, table row hover, glass card effects

---

## 📱 Responsive Breakpoints

| Breakpoint | Target |
|------------|--------|
| `sm` | 640px+ |
| `md` | 768px+ (Tablet) |
| `lg` | 1024px+ (Desktop) |
| `xl` | 1280px+ |

---

##  Deployment

The easiest way to deploy is using the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js).

```bash
npm run build
npm run start
```

Live: [lankalens.vercel.app](https://lankalens.vercel.app)

---

## 📄 License

Private project. All rights reserved.

---

**Built with ❤️ for Sri Lankan couples planning their perfect day**
