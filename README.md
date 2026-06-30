# ticktock — Timesheet Management App

A SaaS-style Timesheet Management application built as a frontend technical assessment for TenTwenty.

---

## 🚀 Live Demo

[https://tentwenty-assessment.vercel.app](https://tentwenty-assessment.vercel.app)

---

## 🔑 Test Credentials

| Field    | Value                  |
|----------|------------------------|
| Email    | john@tentwenty.me      |
| Password | password123            |

---

## ⚙️ Setup Instructions

### 1. Clone the repository

```bash
git clone https://github.com/yourusername/tentwenty-assessment.git
cd tentwenty-assessment
```

### 2. Install dependencies

```bash
npm install
```

### 3. Set up environment variables

Create a `.env.local` file in the root:

```env
NEXTAUTH_SECRET=your-random-secret-here
NEXTAUTH_URL=http://localhost:3000
```

Generate a secret with:

```bash
npx auth secret
```

### 4. Run the development server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

---

## 🛠️ Tech Stack

| Technology | Purpose |
|---|---|
| Next.js 15 (App Router) | Framework |
| TypeScript | Type safety |
| Tailwind CSS | Styling |
| next-auth v5 | Authentication |
| react-hook-form | Form state management |
| zod | Schema validation |
| lucide-react | Icons |
| react-hot-toast | Toast notifications |
| clsx + tailwind-merge | Conditional class merging |

---



---

## ✨ Features

- **Authentication** — next-auth v5 with JWT session and credentials provider
- **Route protection** — middleware redirects unauthenticated users to login
- **Timesheet dashboard** — paginated table with status filter (All / Completed / Incomplete / Missing)
- **Weekly detail view** — day-by-day task list with hours progress bar
- **Add / Edit / Delete entries** — modal form with full validation
- **Internal API routes** — all data fetching goes through `/api/*`, never directly from components
- **Responsive design** — mobile first, tested across sm / md / lg / xl / 2xl / 3xl screens
- **Toast notifications** — success and error feedback on all actions
- **Loading states** — spinner shown during all async operations

---

## 🏗️ Architecture Decisions

- **Route groups** `(auth)` and `(dashboard)` cleanly separate public and protected pages without affecting URLs
- **Mock data lives only in `data/`** and is accessed exclusively through internal API routes — components never import it directly, satisfying the assessment's API integration requirement
- **`data/` is in-memory** — mutations (POST, PUT, DELETE) work during a session but reset on server restart. In production this would be replaced with a database
- **Component size rule** — components were only extracted when reused in 2+ places or exceeded ~100 lines, keeping the codebase lean for this project scale
- **`z.infer<typeof schema>`** used for form types instead of manual interface duplication, keeping form types and validation always in sync

---

## ⏱️ Time Spent

| Task | Time |
|---|---|
| Project setup + auth | 1.5h |
| Login page | 1h |
| Dashboard layout + navbar | 1h |
| Timesheet table + filters + pagination | 2h |
| Weekly detail view | 1.5h |
| Add / Edit / Delete modal | 1.5h |
| API routes | 1h |
| Responsive polish | 1h |
| README + deployment | 30min |
| **Total** | **~11 hours** |

---

## 📝 Assumptions

- Mock data resets on server restart — acceptable for an assessment; production would use a persistent database
- Authentication uses dummy credentials — next-auth is fully wired and would connect to a real provider in production
- No date range filter implemented on the backend — status filter and pagination are fully functional
- Week numbers are pre-defined in mock data — in production these would be auto-generated based on calendar weeks

---

## 🌐 Deployment

Deployed on **Vercel**. To deploy your own:

```bash
npm run build   # verify no build errors first
```

Then push to GitHub and import the repo into [vercel.com](https://vercel.com).

Add these environment variables in Vercel dashboard: