# Changelog

All notable changes to **TestPlatform (Altiora Math)** are documented in this file.

## [1.0.0] - Project Milestones

- Initialized Next.js 14 App Router with strict TypeScript configuration.
- Added OLED black dark mode (`#000000`) and clean light mode theme system.
- Centralized Uzbek (Latin) UI dictionary in `src/lib/i18n.ts`.
- Designed Supabase PostgreSQL schema with Row Level Security policies.
- Implemented protected teacher routes via Next.js middleware and Supabase SSR.
- Added KaTeX inline and display math rendering via `MathRenderer`.
- Built mobile-friendly `MathKeyboard` helper for algebraic and numeric symbols.
- Built teacher `TestEditor` supporting multiple choice, open auto, and open manual questions.
- Added Zod validation schemas for test creation and question updates.
- Implemented Mulberry32 PRNG and Fisher-Yates deterministic seeded shuffling.
- Added mathematical answer normalizer supporting fractions, comma decimals, and tolerances.
- Enforced server-authoritative countdown deadlines and debounced autosave.
- Implemented `useExamGuard` for visibility, blur, and duration-away tracking.
- Added fullscreen blocking overlay and `BroadcastChannel` multi-tab detection.
- Blocked copy/cut/paste, context menu, and DevTools shortcuts during active exams.
- Added teacher results table, student detail view, and manual grading workflow.
- Added UTF-8 BOM CSV export with spreadsheet formula injection protection.
- Added HTML5 canvas `imageCompressor` to shrink mobile camera photos before upload.
- Added `visualViewport` auto-scroll and 5-column question grid drawer for large tests.
- Added real-time KaTeX formula preview beneath student open-answer inputs.
- Added one-click Active/Inactive test toggle and full test cloning.
- Added bulk text question import modal and teacher question image uploads.
- Added item difficulty analytics and printable student result certificates.
- Built real-time Live Proctoring Room with live warnings and force-submit controls.
- Expanded Vitest unit test suite covering shuffle, answer checker, validation, formatters, and proctoring state.
