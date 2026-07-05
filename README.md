# When I Die

A thoughtful end-of-life planning website that helps people document their death wishes, understand local legal requirements, and optionally share their plans with the world.

## Features

- **Death Wish Planning** — Multi-step wizard covering:
  - When to stop treatment (give-up circumstances)
  - Body disposition after death (cremation, green burial, medical donation, etc.)
  - Belongings distribution
  - Money and estate allocation
  - Legacy items (notes, letters, unfinished wishes)
  - Custom text input for every section

- **Legal Guidance** — Jurisdiction-specific guidance based on citizenship and likely country of death, covering advance directives, body disposition laws, wills, notarization, conflict resolution, and cross-border considerations.

- **Dashboard** — View, edit, publish/unpublish, download PDF, or delete your death wishes.

- **Public Registry** — Browse voluntarily published death wishes from other users.

- **Preferences** — Account registration, login, password reset, and 15+ language support.

## Getting Started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Tech Stack

- Next.js 16 (App Router)
- TypeScript
- Tailwind CSS 4
- JSON file storage (API routes)
- JWT authentication
- jsPDF for document export

## Disclaimer

This application provides planning guidance only. It is **not legal advice**. Users should consult qualified legal professionals in their jurisdiction.
