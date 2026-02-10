# Front-End Engineer — Technical Assessment

**Time limit: 30 minutes**

## Overview

Build a **Projects Dashboard** that fetches and displays project data from a mock API. This assessment evaluates your React + TypeScript skills, UI polish, component design, and ability to ship under time constraints.

## Getting Started

```bash
npm install
npm run dev
```

The app runs at `http://localhost:5173`. Start editing `src/App.tsx`.

## What's Provided

- **Vite + React + TypeScript** — fully configured
- **Tailwind CSS + shadcn/ui** — ready to use
- **Pre-built components** in `src/components/ui/`: `Button`, `Input`, `Badge`, `Card`, `Dialog`
- **TypeScript types** in `src/types/project.ts`
- **Mock API** at `/api/projects.json` (50 project records)
- **lucide-react** for icons

You're free to add more shadcn/ui components, install additional packages, or create your own components as needed.

## The Task

Build a Projects Dashboard with the following features:

### Part 1 — Data Fetching & Display (~10 min)

- Fetch project data from `/api/projects.json`
- Render a table or card list showing each project's:
  - Project name
  - Client name (resolved from the linked record)
  - Status (with a colored badge)
  - Due date (formatted for readability)
  - Budget (formatted as currency)
- Show a loading state while the data is being fetched

### Part 2 — Filtering & Interaction (~10 min)

- Add **status filtering** (filter by Active, On Hold, Completed — multi-select or tabs)
- Add a **search input** that filters by project name (client-side)
- Display a count of visible results (e.g., "Showing 12 of 50 projects")

### Part 3 — Detail View & Edge Cases (~10 min)

- Clicking a project opens a **detail panel or modal** showing all fields with better formatting
- Handle edge cases in the data:
  - Some projects have `client: null` (no linked client)
  - Some projects have `budget: null` (no budget set)
  - Some projects have `dueDate: null` (no due date)
  - One project has **all three** as null
- Add at least one UX touch of your choice (animation, keyboard shortcut, empty state illustration, sorting, etc.)

## Data Shape

```typescript
interface Project {
  id: string;
  name: string;
  client: { id: string; name: string } | null;
  status: "Active" | "On Hold" | "Completed";
  dueDate: string | null;   // ISO date string
  budget: number | null;     // USD amount
}
```

## What We're Looking For

| Area | Details |
|------|---------|
| **React + TypeScript** | Clean component decomposition, proper typing, hooks usage |
| **UI quality** | Loading states, formatted data, responsive layout, visual polish |
| **Data thinking** | How you handle linked records, null values, and state management |
| **Reusability** | Do you extract reusable components (StatusBadge, FilterBar, etc.)? |
| **Prioritization** | Did you ship something functional end-to-end, or get stuck perfecting one section? |
| **Code clarity** | Readable code, good naming, any comments explaining tradeoffs |

## Submission

Record a video of you working on the assessment and submit it to the provided email address.

**Tip:** Prioritize shipping a working end-to-end experience. A functional dashboard with clean basics beats a half-finished one with fancy animations.

Good luck!
