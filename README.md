# Dilki Bhanusha — Portfolio

A responsive React + Vite portfolio (lavender, white and purple theme), updated to match the latest CV.

## Run locally
```bash
npm install
npm run dev
```
Open the address shown in the terminal (usually http://localhost:5173).

## Build / deploy
`npm run build` creates the production files in `dist/`. Deploy to Vercel (or any static host).

## What is on the site
Hero (internship availability + CV download) · At-a-glance stats · About · Skills (6 groups) ·
Projects (9, filterable by Backend / Full-stack / Mobile / Design) · Education, certifications and strengths · Contact.

## Editing content
- All text, skills, projects and links: `src/App.jsx` (top of the file).
- Colours, spacing, responsive styling: `src/style.css`.
- Photo: `public/profile.jpg`. CV: `public/Dilki_Bhanusha_CV.pdf` (replace the file to update the download).

## Adding project links
Add a `repo: "https://github.com/..."` line to any project in the `projects` array and a
"View code" link appears on that card. Only University ERP has one right now.
