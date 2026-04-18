# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

Benchmark Coach — open-source video coaching platform. Users upload reference videos (via links), AI extracts key points, then users compare their attempts for scored feedback. Music domain placeholder.

## Commands

```bash
npm run dev          # Start dev server (localhost:3000)
npm run build        # Production build
npm run lint         # ESLint
npx prisma generate  # Regenerate Prisma client after schema changes
npx prisma db push   # Push schema to Supabase
```

## Architecture

- **Framework**: Next.js 16 (App Router, src/ directory)
- **Styling**: Tailwind CSS 4 + DM Sans / DM Serif Display fonts
- **Auth**: NextAuth.js (Google, GitHub, email)
- **Database**: Supabase (PostgreSQL) via Prisma ORM
- **State**: Zustand for client-side state
- **AI**: BYOK (user brings own key) — Claude, GPT-4o, Gemini + Human Review mode
- **Video**: Links only (YouTube, GDrive, Vimeo) — no file upload

## Key Design Decisions

- Warm cream aesthetic (#faf9f6 bg, Miu Miu-inspired)
- Categories are admin-managed, not user-created
- Scoring: 0-100 per attempt, broken down per key point (each worth up to 20)
- Users can analyze without AI ("Human Review" mode)
- Video sources: paste link or Google Drive — no direct upload
