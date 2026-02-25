# Glauk Shabani — Developer Portfolio

A personal portfolio website built to showcase professional experience, projects, and skills. It features a modern dark UI with glassmorphism effects, animated sections, an integrated contact form backed by a Python email service, and an admin dashboard for monitoring visitor requests.

---

## Features

- **Sticky sidebar** with profile card, social links, and CV download
- **Animated sections** that fade in as you scroll
- **Active nav highlighting** — the current section is highlighted in the navbar automatically
- **Smooth scrolling** with correct anchor positioning below the fixed navbar
- **Contact form** that sends emails directly via a Python/Flask backend (no third-party services)
- **Admin dashboard** (`/admin`) — protected by a bearer token, shows request logs with device, browser, OS, IP, and geolocation data
- **Scroll-to-top button** appears after scrolling past the hero section
- **Fully responsive** — works on mobile and desktop

---

## Tech Stack

### Frontend
| Technology | Purpose |
|---|---|
| React 18 + TypeScript | UI framework |
| Vite | Build tool and dev server |
| Tailwind CSS | Utility-first styling |
| shadcn/ui + Radix UI | Accessible component primitives |
| React Router v6 | Client-side routing |
| Lucide React | Icons |

### Backend
| Technology | Purpose |
|---|---|
| Python 3.8+ | Runtime |
| Flask | Web server |
| Flask-CORS | Cross-origin support |
| SQLite | Request log storage |
| Gmail SMTP | Email delivery |
| ip-api.com | IP geolocation for visitor logs |

---

## Project Structure

```
webi/
├── src/
│   ├── components/
│   │   ├── pages/
│   │   │   ├── Index.tsx        # Main portfolio page
│   │   │   ├── Admin.tsx        # Admin dashboard
│   │   │   └── NotFound.tsx     # 404 page
│   │   ├── NavBar.tsx           # Fixed top navbar with active section tracking
│   │   ├── ProfileCard.tsx      # Sidebar profile card
│   │   ├── AnimatedSection.tsx  # Scroll-triggered fade-in wrapper
│   │   ├── SkillsSection.tsx    # Animated skill bars
│   │   ├── Timeline.tsx         # Experience & education timeline
│   │   ├── ProjectsGrid.tsx     # Project cards grid
│   │   ├── ContactSection.tsx   # Contact form (calls Flask backend)
│   │   └── ui/                  # shadcn/ui component library
│   ├── index.css                # Global styles, CSS variables, animations
│   └── App.tsx                  # Router setup
├── server.py                    # Flask backend (email + request logging)
├── api_logging.py               # SQLite logging module
├── requirements.txt             # Python dependencies
├── .env                         # Environment variables (not committed to Git)
├── index.html                   # HTML entry point with SEO meta tags
└── SETUP_BACKEND.md             # Step-by-step backend setup guide
```

---

## Getting Started

### Prerequisites

- **Node.js** 18+
- **Python** 3.8+

### 1. Install frontend dependencies

```bash
npm install
```

### 2. Install backend dependencies

```bash
pip install -r requirements.txt
```

### 3. Configure environment variables

Copy `.env` and fill in your values:

```env
# Gmail credentials for the contact form
GMAIL_EMAIL=your@gmail.com
GMAIL_APP_PASSWORD=xxxx xxxx xxxx xxxx   # 16-char Gmail App Password

# Email recipient
RECIPIENT_EMAIL=your@gmail.com

# Flask
FLASK_ENV=development
FLASK_DEBUG=True

# Admin dashboard access token
ADMIN_TOKEN=your-secure-token-here

# Frontend API URL (update for production)
VITE_API_URL=http://localhost:5000
```

> See [SETUP_BACKEND.md](SETUP_BACKEND.md) for instructions on generating a Gmail App Password.

### 4. Start the backend

```bash
python server.py
```

Flask runs on **http://localhost:5000**

### 5. Start the frontend

In a separate terminal:

```bash
npm run dev
```

Vite runs on **http://localhost:5173**

---

## Available Scripts

| Script | Description |
|---|---|
| `npm run dev` | Start development server |
| `npm run build` | Production build |
| `npm run preview` | Preview production build locally |
| `npm run lint` | Run ESLint |
| `npm run test` | Run unit tests (Vitest) |

---

## Environment Variables

| Variable | Required | Description |
|---|---|---|
| `GMAIL_EMAIL` | Yes | Gmail account used to send emails |
| `GMAIL_APP_PASSWORD` | Yes | 16-character Gmail App Password |
| `RECIPIENT_EMAIL` | Yes | Where contact form emails are delivered |
| `FLASK_ENV` | No | `development` or `production` |
| `ADMIN_TOKEN` | Yes | Bearer token to access `/admin` dashboard |
| `VITE_API_URL` | No | Backend base URL (defaults to `http://localhost:5000`) |

---

## Admin Dashboard

The admin panel is accessible at `/admin`. It requires a bearer token (set as `ADMIN_TOKEN` in `.env`).

Features:
- View all visitor request logs
- Filter by device type, IP address, or country
- Paginated log table with browser, OS, and geolocation columns
- Clear all logs

> The Admin link is intentionally not shown in the public navbar. Navigate to `/admin` directly.

---

## Deployment

### Frontend

Build the static files:

```bash
npm run build
```

The `dist/` folder can be deployed to any static host (Vercel, Netlify, GitHub Pages, etc.).

Set `VITE_API_URL` to your production backend URL before building:

```env
VITE_API_URL=https://your-backend-domain.com
```

### Backend

For production, run Flask with a proper WSGI server:

```bash
pip install gunicorn
gunicorn server:app
```

Set `FLASK_ENV=production` in your server's environment variables and never expose `.env` publicly.

---

## License

This project is personal and not licensed for redistribution.
