---
name: project-glow-apex
description: Glow Apex is a PR agency landing page — stack, pages, conventions, and changelog location
metadata:
  type: project
---

Glow Apex is a public relations agency landing page (not a social media growth tool — early copy referenced BuyRealViews but the site is PR-focused).

**Stack:** React 19 + TypeScript + Vite + Tailwind CSS v3 + Framer Motion v12 + React Router v7 + React Hook Form + Zod + Lucide React.

**Pages:** `/` (Home), `/about`, `/services`, `/contact`

**Key conventions:**
- Dark theme throughout (`bg-[#0A0A0A]`)
- Accent color: emerald (buttons, icons, text, borders) — `emerald-400/500`
- Ambient bg glow blobs: blue (`bg-blue-500/[0.0X]`) — see [[feedback-bg-color]]
- Shared utilities: `.gradient-text`, `.glass`, `.glass-hover`, `.emerald-glow` in `src/index.css`
- Every page uses `SectionReveal` + `fadeUp`/`stagger` Framer Motion variants
- `ScrollToTop` in `App.tsx` ensures every navigation starts at top of page

**Changelog:** All changes are logged to `.claude/CHANGES.md` — append new entries there after each session.

**Why:** This is the user's client/business site; they maintain it iteratively.
**How to apply:** When adding sections, follow the SectionReveal + glass card pattern. Log changes to .claude/CHANGES.md when asked.
