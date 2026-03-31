# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project

DraftSight — a project for STATS 170A.

## Tech Stack

- Vite + React + Tailwind CSS v4
- Framer Motion for scroll animations
- Single-page site with sections: Hero, Overview, Team, Methodology, Documents, Footer

## Commands

- `npm run dev` — start dev server
- `npm run build` — production build to dist/
- `npm run preview` — preview production build

## Structure

- `src/components/` — all React components (Navbar, Hero, DraftCard, Overview, Team, Methodology, Documents, Footer, AnimatedSection)
- `src/index.css` — Tailwind imports + custom utilities (glass-card, gradient-text, animations)
- `public/docs/` — PDF documents for the Documents section

