# Al Wessam Contracting Company — Official Corporate Website
**شركة الوسام للمقاولات (ACC) — نبني اليوم... لنصنع المستقبل**

Production-ready, bilingual (**Arabic RTL default** / **English LTR**) corporate web application built with **Next.js 15 (App Router)**, **React 19**, **TypeScript**, **Tailwind CSS v4**, and **Framer Motion**, using exclusively verified data, site photography, certificates, and official branding extracted from the Al Wessam Contracting Company Profile PDF and official logo.

---

## Project Folder Structure

```text
al-wessam-website/
├── public/
│   └── images/
│       ├── brand/            # Official transparent PNG & JPG logo
│       ├── sections/         # Chairman portrait & editorial construction photography
│       ├── activities/       # 6 specialized technical activity photos (Rock Cutting, Shotcrete, Gabion, etc.)
│       ├── projects/         # 37 authentic executed project site photos from the Company Profile PDF
│       └── certs/            # 12 official Saudi government certificates & compliance scans
├── data/
│   └── inquiries.json        # Auto-generated persistent storage for submitted contact inquiries
├── src/
│   ├── app/
│   │   ├── layout.tsx        # Root layout (Cairo Arabic + Plus Jakarta Sans English fonts, SEO metadata)
│   │   ├── globals.css       # Brand color tokens (Navy, Crimson, Gold) & RTL/LTR styles
│   │   ├── page.tsx          # Homepage
│   │   ├── about/page.tsx    # About Us (History, Chairman Message, Vision/Mission, Methodology, ISO, Org Chart)
│   │   ├── services/page.tsx # Services (8 Core Sectors + 9 Specialized Engineering Activities)
│   │   ├── projects/
│   │   │   ├── page.tsx      # Portfolio (Ongoing 98% & 40% + Filterable Executed Catalog + 14 Etimad Contracts)
│   │   │   └── [slug]/page.tsx # Dedicated detail page for every ongoing & executed project
│   │   ├── certifications/page.tsx # Interactive Certificates Gallery & High-Res Lightbox Modal
│   │   ├── contact/page.tsx  # Contact Us (Validated Form, WhatsApp, Phone, Email, Baljurashi HQ Map)
│   │   └── api/contact/route.ts # Full-stack POST endpoint (validation, rate limit, JSON persistence, SMTP)
│   ├── components/           # Reusable UI components (Navbar, Footer, ProjectCard, ProgressRing, ContactForm, etc.)
│   ├── context/              # LanguageContext (AR RTL default / EN LTR toggle with localStorage)
│   └── data/                 # Clean content separation (company.ts, services.ts, projects.ts, certifications.ts)
├── .env.example              # Optional SMTP credentials template
├── next.config.ts
└── package.json
```

---

## Quick Start (Install & Run Locally)

Requirements: **Node.js 18+** (tested on Node.js 26) and **npm**.

```bash
# 1. Navigate to the project folder
cd al-wessam-website

# 2. Install dependencies
npm install

# 3. Run the development server
npm run dev
```

Open **http://localhost:3000** in your browser.
*(On Windows PowerShell if `.ps1` script execution is restricted, run `npm.cmd install` and `npm.cmd run dev`.)*

### Production Build & Start
```bash
npm run build
npm run start
```

---

## Contact Form Backend & Optional Email Forwarding

The contact form submits to `POST /api/contact` (`src/app/api/contact/route.ts`), which provides:
- Server-side validation (Arabic & English error messages)
- Honeypot anti-spam protection and IP rate limiting
- Automatic persistent server-side logging to `data/inquiries.json` with a unique reference ID (`ACC-YYYYMMDD-XXXX`)
- **Optional automatic email forwarding to `Alwessam7@gmail.com`** via SMTP (`nodemailer`)

### To Enable Automatic Email Forwarding:
1. Copy `.env.example` to `.env.local`:
   ```bash
   cp .env.example .env.local
   ```
2. If using Gmail (`Alwessam7@gmail.com`), create a **Google App Password** in your Google Account Security settings (requires 2-Step Verification).
3. Update `.env.local`:
   ```env
   SMTP_HOST=smtp.gmail.com
   SMTP_PORT=465
   SMTP_SECURE=true
   SMTP_USER=Alwessam7@gmail.com
   SMTP_PASS=your-16-char-gmail-app-password
   CONTACT_RECIPIENT_EMAIL=Alwessam7@gmail.com
   ```
4. Restart the server (`npm run dev` or `npm run start`).

---

## How to Update Content, Photos, Projects & Progress Percentages

All website text, statistics, projects, services, and certificates are cleanly separated in `src/data/`:

- **Company Info, Phone, Email, Chairman Message, Vision/Mission, Stats**: Edit `src/data/company.ts`
- **Ongoing Projects Progress (e.g., Bani Hilal Hotel 98% or Square Al Khayaliyah 40%)**:
  - Edit `ongoingProjects` in `src/data/projects.ts`
  - Update `completion` (e.g., `98` -> `100`), `milestones`, or add new real site photos into `public/images/projects/` and list their paths in the project's `images: ['/images/projects/your-photo.jpg']` array.
- **Executed Projects & Etimad Contracts**: Edit `executedProjects` and `etimadContracts` in `src/data/projects.ts`
- **Services & Specialized Activities**: Edit `src/data/services.ts`
- **Certificates & Validity Dates**: Replace scanned images in `public/images/certs/` and update metadata in `src/data/certifications.ts`

---

## Deployment Instructions

### Option 1: Vercel (Recommended — Zero Config)
1. Push the `al-wessam-website` repository to GitHub, GitLab, or Bitbucket.
2. Import the repository at [vercel.com/new](https://vercel.com/new).
3. Add your optional SMTP variables (`SMTP_HOST`, `SMTP_PORT`, `SMTP_USER`, `SMTP_PASS`, `CONTACT_RECIPIENT_EMAIL`) in **Project Settings -> Environment Variables**.
4. Click **Deploy**.
   *(Note: On serverless platforms like Vercel, enable SMTP variables so inquiries are delivered directly to your inbox since serverless filesystems are ephemeral.)*

### Option 2: Self-Hosted VPS / Dedicated Server (Node.js + PM2 / Nginx)
```bash
npm install
npm run build
npx pm2 start npm --name "al-wessam-web" -- start
```
Proxy port `3000` behind Nginx with HTTPS (Let's Encrypt). On a VPS, both `data/inquiries.json` persistence and optional SMTP forwarding work simultaneously.
