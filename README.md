# Mateo Corrales — Personal Portfolio

Multilingual personal portfolio built with Next.js, React and TypeScript. It presents professional experience, projects, contact information and an interactive 3D badge.

## Features

- English and Spanish language support.
- Responsive Home, About, Projects and Contact sections.
- Active navbar tracking while scrolling or selecting a section.
- Interactive 3D badge using React Three Fiber and Drei.
- Automatic smooth return to the badge's initial position.
- Language-specific badge textures.
- Formspree contact form.
- Copy-email action with localized success feedback.

## Stack

- Next.js 16
- React 19
- TypeScript
- Tailwind CSS 4
- Three.js, React Three Fiber and Drei
- Formspree

## Requirements

- Node.js 20 or newer
- npm
- A Formspree form for real contact submissions

## Installation

```bash
git clone https://github.com/MattCV/Personal_Portfolio.git
cd Personal_Portfolio
npm install
```

Create the local environment file:

```bash
cp .env.example .env.local
```

On Windows PowerShell:

```powershell
Copy-Item .env.example .env.local
```

Replace the placeholder with the final ID of your Formspree form, not the complete URL:

```env
NEXT_PUBLIC_FORMSPREE_FORM_ID=your-form-id
```

## Development

```bash
npm run dev
```

Open `http://localhost:3000`.

## Validation

```bash
npm run lint
npm run build
```

## Project structure

```text
src/
├── app/
│   ├── layout.tsx
│   ├── page.tsx
│   └── globals.css
└── components/
    ├── About.tsx
    ├── Badge.tsx
    ├── Contact.tsx
    ├── Footer.tsx
    ├── Hero.tsx
    ├── LanguageProvider.tsx
    ├── Navbar.tsx
    ├── Projects.tsx
    └── Scroll.tsx

public/
├── Badge-Mateo-Texture.jpg
├── Badge-Mateo-Texture-EN.jpg
├── Logo_portfolio.svg
└── clipboard.svg
```

## Environment variables

| Variable | Purpose |
| --- | --- |
| `NEXT_PUBLIC_FORMSPREE_FORM_ID` | Identifies the Formspree endpoint used by the contact form |

Only public client-side values should use the `NEXT_PUBLIC_` prefix. Do not place private API keys or secrets in these variables. Configure `NEXT_PUBLIC_FORMSPREE_FORM_ID` in `.env.local` locally and in the Vercel project environment settings for deployment.

`.env.example` is safe to commit because it contains a placeholder only. `.env.local` and other local environment files are ignored by Git.

## Vercel deployment

1. Push the repository to GitHub.
2. Import the repository into Vercel.
3. Select Next.js when prompted.
4. Add `NEXT_PUBLIC_FORMSPREE_FORM_ID` under **Project Settings > Environment Variables**.
5. Assign it to the required environments and deploy.

Recommended settings:

```text
Framework preset: Next.js
Build command: npm run build
Output directory: .next
Install command: npm install
```

## Files excluded from Git

`.gitignore` excludes generated and local-only content, including:

- `node_modules/`
- `.next/`
- `out/` and `build/`
- `.env.local` and other local environment files
- `*.tsbuildinfo`
- `.vercel/`
- Coverage reports
- Editor and operating-system files

Keep `.env.example` committed as setup documentation, without real credentials.

## License

Personal portfolio project. All rights reserved unless a license is explicitly added.
