---
name: feedback-bg-color
description: Use blue (not green/emerald) for ambient background glow blobs
metadata:
  type: feedback
---

Use `bg-blue-500/[0.0X]` for all ambient background atmosphere effects (large blurred glow blobs in pointer-events-none layers).

**Why:** User explicitly asked to switch from emerald/green to blue for bg effects.

**How to apply:** When adding new sections or pages with ambient glow blobs, always use blue. The emerald color is reserved for UI elements only (buttons, icons, text, borders — which use Tailwind shorthand notation like `/10`, `/15`, `/20`).
