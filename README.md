# IsaWebDev.com - Enterprise AI-Driven IoT Admin Dashboard

A premium, enterprise-grade admin dashboard for intelligent IoT device management, built with React 18, TypeScript, and Tailwind CSS.

![IsaWebDev Dashboard](https://img.shields.io/badge/version-1.0.0-blue)
![React](https://img.shields.io/badge/React-18.3.1-61dafb)
![TypeScript](https://img.shields.io/badge/TypeScript-5.4.2-3178c6)
![Tailwind CSS](https://img.shields.io/badge/Tailwind-3.4.1-38bdf8)

## 🚀 Features

### Core Functionality
- **🔐 Authentication System** - Secure login with protected routes
- **📊 Dashboard Overview** - Real-time IoT network visualization
- **📱 Device Management** - Comprehensive device monitoring and control
- **🤖 AI Automation Rules** - Intelligent workflow builder
- **📈 Analytics & Reports** - Multi-tab insights with interactive charts
- **🔌 API & Webhooks** - Full API integration management
- **⚙️ Settings Panel** - Complete account and organization configuration

### Technical Highlights
- ✅ Full TypeScript implementation
- ✅ Code-splitting with React.lazy + Suspense
- ✅ Route-based lazy loading
- ✅ Responsive design (mobile, tablet, desktop)
- ✅ Dark theme with brand colors
- ✅ Framer Motion animations
- ✅ Recharts for data visualization
- ✅ Zustand for state management
- ✅ Hot toast notifications

### Brand Colors
- Primary Background: `#0A4531` (Deep Emerald Green-Black)
- Accent: `#DA9928` (Warm Gold/Orange)
- Pure Black: `#000000`
- Text Primary: `#E5E7EB`
- Text Secondary: `#9CA3AF`

## 📦 Installation

### Prerequisites
- Node.js 18+ 
- npm or yarn

### Setup Instructions

1. **Clone or extract the project**
```powershell
cd d:\isawebdev.com
```

2. **Install dependencies**
```powershell
npm install
```

3. **Start development server**
```powershell
npm run dev
```

The application will be available at `http://localhost:5173`

## 🏗️ Project Structure

```
isawebdev.com/
├── public/
│   └── favicon.svg
├── src/
│   ├── components/
│   │   ├── layout/
│   │   │   ├── DashboardLayout.tsx
│   │   │   ├── Sidebar.tsx
│   │   │   ├── Navbar.tsx
│   │   │   ├── Breadcrumbs.tsx
│   │   │   └── MobileBottomNav.tsx
│   │   ├── AnimatedBackground.tsx
│   │   ├── ProtectedRoute.tsx
│   │   ├── StatCard.tsx
│   │   ├── IoTNetworkMap.tsx
│   │   ├── DataIngestionChart.tsx
│   │   └── RecentAlertsFeed.tsx
│   ├── pages/
│   │   ├── Login.tsx
│   │   ├── Dashboard.tsx
│   │   ├── Devices.tsx
│   │   ├── Automation.tsx
│   │   ├── Analytics.tsx
│   │   ├── ApiWebhooks.tsx
│   │   ├── Settings.tsx
│   │   └── NotFound.tsx
│   ├── store/
│   │   └── authStore.ts
│   ├── data/
│   │   └── mockData.ts
│   ├── types/
│   │   └── index.ts
│   ├── App.tsx
│   ├── main.tsx
│   └── index.css
├── index.html
├── vite.config.ts
├── tailwind.config.js
├── tsconfig.json
├── package.json
└── README.md
```

## 🎯 Key Pages

### 1. Login (`/login`)
- Centered authentication form
- Animated IoT network background
- Demo: Use any email/password to login

### 2. Dashboard (`/dashboard`)
- Real-time statistics cards
- Live IoT network map with animated nodes
- Data ingestion chart (updates every 3 seconds)
- Recent alerts feed
- Quick actions panel

### 3. Devices Management (`/devices`)
- Filterable device grid
- Live status updates (simulated every 5 seconds)
- Add/Edit/Delete functionality
- Health score visualization
- Pagination

### 4. AI Automation Rules (`/automation`)
- Visual workflow builder
- Enable/Disable rules
- Trigger and action configuration
- Usage statistics

### 5. Analytics & Reports (`/analytics`)
- Multiple tabs: Overview, Predictive Maintenance, Energy, Anomaly
- Interactive charts (Area, Bar, Pie)
- Export functionality (CSV/PDF mock)
- Date range filtering

### 6. API & Webhooks (`/api`)
- API key management
- Webhook configuration
- Interactive API tester
- Code snippets (JavaScript, Python, Go)
- Copy-to-clipboard functionality

### 7. Settings (`/settings`)
- Account management
- Organization settings
- Notification preferences
- Security (password, 2FA)
- Billing information
- Danger zone

## 🔑 Demo Credentials

**Any email and password combination will work for demo purposes.**

Example:
- Email: `admin@isawebdev.com`
- Password: `password`

## 🎨 Customization

### Modifying Brand Colors
Edit `tailwind.config.js`:
```javascript
colors: {
  primary: {
    DEFAULT: '#0A4531', // Your primary color
    // ...
  },
  accent: {
    DEFAULT: '#DA9928', // Your accent color
    // ...
  },
}
```

### Adding New Pages
1. Create page component in `src/pages/`
2. Add route in `src/App.tsx`
3. Add sidebar link in `src/components/layout/Sidebar.tsx`

## 📱 Responsive Design

- **Desktop** (≥1024px): Full sidebar navigation
- **Tablet** (768px-1023px): Collapsible sidebar
- **Mobile** (<768px): Hamburger menu + bottom navigation

## 🚀 Build for Production

```powershell
npm run build
```

Output will be in the `dist/` directory.

### Preview Production Build
```powershell
npm run preview
```

## 🔧 Performance Optimization

- Route-based code splitting
- Lazy loading of components
- Image optimization (webp format recommended)
- Tailwind CSS JIT mode with purging
- Optimized bundle chunks

### Target Lighthouse Scores
- Performance: 95+
- Accessibility: 95+
- Best Practices: 95+
- SEO: 95+

## 📚 Technology Stack

| Technology | Version | Purpose |
|------------|---------|---------|
| React | 18.3.1 | UI Framework |
| TypeScript | 5.4.2 | Type Safety |
| Vite | 5.1.4 | Build Tool |
| Tailwind CSS | 3.4.1 | Styling |
| React Router | 6.22.0 | Routing |
| Framer Motion | 11.0.3 | Animations |
| Recharts | 2.12.0 | Charts |
| Zustand | 4.5.0 | State Management |
| Lucide React | 0.344.0 | Icons |
| React Hot Toast | 2.4.1 | Notifications |

## 🐛 Troubleshooting

### Port already in use
```powershell
# Change port in vite.config.ts or kill the process
npm run dev -- --port 3000
```

### Build errors
```powershell
# Clear node_modules and reinstall
Remove-Item -Recurse -Force node_modules
Remove-Item package-lock.json
npm install
```

## 📄 License

This project is proprietary and confidential. © 2025 IsaWebDev.com. All rights reserved.

## 🤝 Support

For support, contact: support@isawebdev.com

---

**Built with ❤️ for the future of IoT**
