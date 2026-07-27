# Admin Analytics Dashboard

A polished, fully responsive admin analytics dashboard for a fictional e-commerce store, built to demonstrate real-world frontend patterns: layout composition, client-side data tables, interactive charts, and a persisted dark mode — all powered by local mock data with no backend required.

## Features

- **Persistent sidebar navigation** with Dashboard, Orders, Customers and Settings sections, real client-side routing, a desktop icon-rail collapse mode, and an off-canvas drawer on mobile.
- **Topbar** with page title, notification bell, a working dark-mode toggle, and a fake user avatar menu.
- **Stat cards** for Total Revenue, Total Orders, Active Users and Conversion Rate, each with an icon and a colored up/down trend indicator versus the last period.
- **Revenue trend line chart** (Chart.js) plotting 12 months of revenue with a gradient fill.
- **Sales by category bar chart** comparing performance across product categories.
- **Traffic sources doughnut chart** with a percentage breakdown in the tooltip.
- **Recent orders table** with client-side column sorting and pagination, horizontal scroll on small screens, and colored status badges (Completed / Pending / Cancelled / Refunded).
- **Real dark mode**: toggling flips Tailwind's `dark:` classes across the entire app, restyles every chart's axes/legend/tooltip colors, and persists the choice to `localStorage` (with a no-flash boot script and OS preference fallback).
- **Fully responsive**: stat cards and charts reflow from 4 → 2 → 1 columns, the sidebar becomes a slide-in drawer on mobile, and the orders table scrolls horizontally instead of breaking the layout.

## Tech Stack

- [React 18](https://react.dev/) + [Vite](https://vitejs.dev/)
- [React Router](https://reactrouter.com/) for client-side routing
- [Tailwind CSS](https://tailwindcss.com/) (`darkMode: 'class'`)
- [Chart.js](https://www.chartjs.org/) via [react-chartjs-2](https://react-chartjs-2.js.org/)
- Local mock data (`src/data`) — no backend, no API calls

## Live Demo

> _Add your deployed link here once published, e.g. Vercel/Netlify:_
> **[Live Demo](https://your-deployment-url.example.com)**

## Screenshots

> _Add screenshots of the dashboard (light & dark mode, mobile view) here:_
>
> `![Dashboard - Light](./screenshots/dashboard-light.png)`
> `![Dashboard - Dark](./screenshots/dashboard-dark.png)`
> `![Dashboard - Mobile](./screenshots/dashboard-mobile.png)`

## Project Structure

```
src/
├── components/
│   ├── dashboard/    # StatCard, charts, orders table, chart card wrapper
│   ├── layout/       # Sidebar, Topbar, DashboardLayout
│   └── ui/           # Icons, Badge
├── context/          # ThemeContext, SidebarContext
├── data/             # Mock revenue, category, traffic and order data
├── hooks/            # useChartTheme
├── lib/              # Chart.js registration
└── pages/            # Dashboard, Orders, Customers, Settings
```

## Run Locally

```bash
npm install
npm run dev
```

Build for production:

```bash
npm run build
npm run preview
```

## Author

**Sirojiddin Bahrom o'g'li** — sirojiddinpanjiyev65@gmail.com
