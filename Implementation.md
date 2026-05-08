# ChemWisePH — Chemical Technician Implementation Blueprint

> Chemical Technician board exam companion app. Study Smart. Prepare with Direction. Next.js 15 + Tailwind CSS + Supabase + TypeScript (strict).

---

## Phase 1: Project Foundation

### 1.1 Initialize Next.js Project

- Scaffold with `npx -y create-next-app@latest ./ --typescript --tailwind --eslint --app --src-dir --use-npm`
- Enable strict mode in `tsconfig.json`
- Configure `tailwind.config.ts` with all LearnFast design tokens (see CLAUDE.md)
- Install dependencies:

```bash
npm i @supabase/supabase-js @supabase/ssr @heroicons/react clsx tailwind-merge zustand
npm i -D playwright @playwright/test
```

### 1.2 Tailwind Config

Populate `tailwind.config.ts` with brand colors, typography, spacing, and border-radius tokens from the design system. Register Manrope via `next/font/google` in root layout.

### 1.3 Global Styles (`globals.css`)

```css
@tailwind base;
@tailwind components;
@tailwind utilities;

@layer base {
  body {
    @apply bg-surface text-black font-sans antialiased;
  }
}
```

### 1.4 Utility: `cn()` helper

```ts
// src/lib/utils.ts
import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';
export function cn(...inputs: ClassValue[]) { return twMerge(clsx(inputs)); }
```

---

## Phase 2: Supabase & Auth

### 2.1 Supabase Config

- Create `src/lib/supabase/client.ts` — browser client.
- Create `src/lib/supabase/server.ts` — server-side client (Server Components / Actions).
- Create `src/lib/supabase/middleware.ts` — middleware client to refresh sessions.

### 2.2 Auth Provider

- `src/providers/auth-provider.tsx` — React Context wrapping Supabase `onAuthStateChange`.
- Expose `useAuth()` hook returning `{ user, loading, signIn, logOut }`.

### 2.3 Protected Routes

- `src/middleware.ts`: redirect unauthenticated users to `/login`.
- `/login` page with Google sign-in button using brand styling triggering Supabase OAuth.

---

## Phase 3: App Shell & Navigation

### 3.1 Layout Structure

```
src/app/(main)/layout.tsx   → Shell with BottomNav (authenticated)
src/app/(auth)/layout.tsx   → Minimal layout (login, onboarding)
```

### 3.2 Bottom Navigation Bar

Five tabs matching the primary navigation:

| Tab         | Icon (Heroicons Outline)  | Route              |
| ----------- | ------------------------- | ------------------ |
| Dashboard   | `HomeIcon`                | `/dashboard`       |
| Learn       | `BookOpenIcon`            | `/learn`           |
| Take a Quiz | `PencilSquareIcon` (CTA)  | `/quiz`            |
| Schedule    | `CalendarDaysIcon`        | `/schedule`        |
| Menu        | `Bars3Icon`               | `/menu`            |

- Active tab: `text-brand` with `border-t-2 border-brand`
- Inactive: `text-outline`
- Center "Take a Quiz" rendered as a floating `bg-brand` pill CTA above the bar
- Fixed to bottom, `min-h-[64px]`, safe-area padding

### 3.3 Header

- Page title (left-aligned, `text-h2 text-black`)
- User avatar (right, circular, tappable → menu)

---

## Phase 4: Core Feature Pages

### 4.1 Dashboard (`/dashboard`)

**Widgets:**

| Widget            | Data                        | Component              |
| ----------------- | --------------------------- | ---------------------- |
| LearnFastScore            | Composite readiness score   | `LearnFastScoreCard` — large circular progress, `text-brand` |
| Quizzes Taken     | Total count                 | `StatCard`             |
| Average Score     | Percentage                  | `StatCard`             |
| Subjects Progress | Per-subject bar chart       | `SubjectProgressList`  |

- Cards use `bg-surface-white rounded-lg p-4` with soft shadow.
- LearnFastScore is the hero element — large, centered, animated ring.

### 4.2 Learn (`/learn`)

**Views:**

1. **All Subjects** — Grid/list of Chemistry subjects (General, Organic, Inorganic, Analytical, Physical, Biochem). Each card shows:
   - Subject name, icon
   - Progress bar (`bg-brand` fill / `bg-surface-high` track)
   - Module count (e.g., "12/20 modules")

2. **Subject Detail** (`/learn/[subject]`) — List of modules within a subject. Current module highlighted with `border-brand`.

3. **Module View** (`/learn/[subject]/[module]`) — Content reader (text, images, key formulas). Mark as complete CTA.

### 4.3 Take a Quiz (`/quiz`)

**Quiz Creation Flow:**

1. **Configure** (`/quiz`) — Form with:
   - Number of items (slider or input: 10, 20, 30, 50, 100)
   - Subject selection (multi-select chips — active: `bg-brand text-white`, inactive: `bg-surface-base text-black`)
   - "Start Quiz" primary button

2. **Quiz Session** (`/quiz/[sessionId]`) — One question at a time:
   - Question text, 4 choices (radio cards)
   - Selected: `border-2 border-brand bg-brand-ghost`
   - Progress bar at top
   - Next / Previous navigation

3. **Results** (`/quiz/[sessionId]/results`) — Score summary, per-subject breakdown, review incorrect answers.

### 4.4 Schedule (`/schedule`)

- **Calendar View** — Month grid with dot indicators:
  - 🔴 `bg-brand` dot — Quiz taken
  - 🔵 `bg-black` dot — Learning activity
  - 🟢 `bg-emerald-500` dot — Attendance / login streak
- **Legend** below calendar explaining dot colors
- Tapping a date shows activity summary for that day
- Current date highlighted with `bg-brand-ghost` ring

### 4.5 Menu (`/menu`)

List-based page for secondary features:

- Profile / Account Settings
- Study Reminders
- Bookmarked Questions
- Performance Analytics
- App Settings (future dark mode toggle placeholder)
- About / Help
- Sign Out

Each item: icon (outline) + label + chevron right. Dividers between groups.

---

## Phase 5: PWA Configuration

### 5.1 Web App Manifest (`public/manifest.json`)

```json
{
  "name": "LearnFast!",
  "short_name": "LearnFast!",
  "description": "NMAT Review Companion",
  "start_url": "/dashboard",
  "display": "standalone",
  "orientation": "portrait",
  "theme_color": "#F59E0B",
  "background_color": "#FAFAFA",
  "icons": [
    { "src": "/icons/icon-192.png", "sizes": "192x192", "type": "image/png" },
    { "src": "/icons/icon-512.png", "sizes": "512x512", "type": "image/png" },
    { "src": "/icons/icon-maskable.png", "sizes": "512x512", "type": "image/png", "purpose": "maskable" }
  ]
}
```

### 5.2 Service Worker Strategy (next-pwa + Workbox)

| Resource       | Strategy                | Fallback          |
| -------------- | ----------------------- | ----------------- |
| App shell      | Cache-first             | —                 |
| API / Supabase | Stale-while-revalidate  | IndexedDB cache   |
| Images / fonts | Cache-first (30d TTL)   | —                 |
| Quiz data      | Cache-first + bg sync   | IndexedDB queue   |

### 5.3 Offline Sync

- Queue database writes (quiz results, progress updates) in IndexedDB when offline.
- Replay queued writes on `online` event via Background Sync API.
- Show offline indicator banner: `bg-black text-white` strip at top.

### 5.4 Install Prompt

- Capture `beforeinstallprompt` event in `InstallProvider`.
- Show custom branded banner: "Add LearnFast! to your home screen" with `bg-brand` install button.
- Dismiss stores preference in `localStorage`.

---

## Phase 6: Data Models (Supabase — Draft)

> Schema is TBD. Below are initial proposed shapes.

```ts
// src/types/index.ts

interface UserProfile {
  uid: string;
  displayName: string;
  email: string;
  photoURL: string | null;
  createdAt: Timestamp;
  streak: number;
  lastActiveDate: string; // YYYY-MM-DD
}

interface Subject {
  id: string;
  name: string;          // e.g., "Organic Chemistry"
  slug: string;          // e.g., "organic-chemistry"
  moduleCount: number;
  icon: string;          // Heroicon component name
}

interface Module {
  id: string;
  subjectId: string;
  title: string;
  order: number;
  content: string;       // Markdown or structured content
}

interface UserProgress {
  uid: string;
  subjectId: string;
  completedModules: string[];  // Module IDs
  lastModuleId: string | null;
}

interface QuizSession {
  id: string;
  uid: string;
  createdAt: Timestamp;
  subjects: string[];          // Subject IDs included
  totalItems: number;
  score: number;
  answers: QuizAnswer[];
}

interface QuizAnswer {
  questionId: string;
  selectedOption: number;
  correct: boolean;
}

interface ScheduleEntry {
  uid: string;
  date: string;               // YYYY-MM-DD
  type: 'quiz' | 'learning' | 'login';
  referenceId?: string;       // QuizSession or Module ID
}
```

---

## Phase 7: Testing (Playwright E2E)

### Test Suites

| Suite                  | File                       | Covers                                    |
| ---------------------- | -------------------------- | ----------------------------------------- |
| Auth Flow              | `e2e/auth.spec.ts`         | Google login → redirect to dashboard      |
| Dashboard              | `e2e/dashboard.spec.ts`    | LearnFastScore renders, stats display, navigation |
| Learn                  | `e2e/learn.spec.ts`        | Subject list, module navigation, progress |
| Quiz Creation          | `e2e/quiz.spec.ts`         | Configure quiz, take quiz, view results   |
| Schedule               | `e2e/schedule.spec.ts`     | Calendar renders, dots, day detail        |
| Offline Mode           | `e2e/offline.spec.ts`      | `context.setOffline(true)` — cached pages |
| Install Prompt         | `e2e/install.spec.ts`      | Banner appears, dismiss persists          |

### Playwright Config

```ts
// playwright.config.ts
export default defineConfig({
  testDir: './e2e',
  use: {
    baseURL: 'http://localhost:3000',
    viewport: { width: 390, height: 844 },  // iPhone 14 Pro
  },
  projects: [{ name: 'chromium', use: { ...devices['Desktop Chrome'] } }],
  webServer: {
    command: 'npm run dev',
    port: 3000,
    reuseExistingServer: !process.env.CI,
  },
});
```

---

## Phase 8: CI/CD (GitHub Actions)

### `.github/workflows/ci.yml`

```yaml
name: CI
on: [push, pull_request]
jobs:
  check:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - uses: actions/setup-node@v4
        with: { node-version: 20 }
      - run: npm ci
      - run: npx tsc --noEmit
      - run: npm run lint
      - run: npm run build
      - run: npx playwright install --with-deps chromium
      - run: npx playwright test
```

### Deployment

- **Vercel Git Integration**: Auto-deploy `main` branch to production.
- Preview deployments for PRs.

---

## Implementation Order

| #  | Phase                    | Priority | Est. Effort |
| -- | ------------------------ | -------- | ----------- |
| 1  | Project Foundation       | 🔴 P0    | 1 day       |
| 2  | Supabase & Auth          | 🔴 P0    | 1 day       |
| 3  | App Shell & Navigation   | 🔴 P0    | 1 day       |
| 4a | Dashboard                | 🔴 P0    | 2 days      |
| 4b | Learn                    | 🔴 P0    | 2 days      |
| 4c | Take a Quiz              | 🔴 P0    | 3 days      |
| 4d | Schedule                 | 🟡 P1    | 2 days      |
| 4e | Menu                     | 🟡 P1    | 1 day       |
| 5  | PWA Config               | 🔴 P0    | 1 day       |
| 6  | Data Models & Supabase   | 🔴 P0    | 1 day       |
| 7  | E2E Tests                | 🟡 P1    | 2 days      |
| 8  | CI/CD                    | 🟡 P1    | 0.5 day     |
|    | **Total**                |          | **~16 days** |

---

## Open Decisions

- [ ] **Content source**: How will Chemistry modules/questions be authored and stored? (Supabase, CMS, markdown files?)
- [ ] **LearnFastScore algorithm**: How is the composite readiness score calculated?
- [ ] **Question bank**: Pre-loaded or dynamically fetched? How large is the initial bank?
- [ ] **Push notifications**: Deferred — can add push notifications later.
- [ ] **Gamification details**: Streak rules (daily login? quiz completion?), badges, rewards.
