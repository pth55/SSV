# Secure Student Vault

A modern, TypeScript + React web app scaffolded with Vite that provides a polished UI for uploading, viewing and managing student files and related functionality. The project uses a component-driven design (shadcn/ui and Radix primitives), Tailwind CSS for styling, and includes helper libraries for contract integration and utilities.

**Quick overview**

- **Purpose:** Provide a secure, easy-to-use interface to upload, list, and manage student files with profile and dashboard views.
- **Key areas:** Upload zone, file cards, profile modal, dashboard pages, and a small `lib` layer for contract/ABI utilities.

**Features**

- **File upload UI:** Drag-and-drop upload zone and file cards (`src/components/UploadZone.tsx`, `src/components/FileCard.tsx`).
- **Profile & account UI:** Profile modal and profile view components (`src/components/ProfileModal.tsx`, `src/components/ProfileView.tsx`).
- **Routing & pages:** Landing, Dashboard, Index, and NotFound pages in `src/pages/`.
- **Design system:** Reusable UI primitives and components under `src/components/ui/` (buttons, dialogs, inputs, toasts, etc.).
- **Smart contract helpers:** ABI and contract helpers in `src/lib/abi.ts` and `src/lib/contract.ts` for on-chain integrations.

**Tech stack**

- **Framework:** React + TypeScript (Vite)
- **Styling:** Tailwind CSS
- **UI primitives:** shadcn UI / Radix components
- **State / data:** `@tanstack/react-query` (present in deps)
- **Web3:** `web3` and contract helpers under `src/lib`
- **Bundler / dev server:** Vite

**Requirements**

- Node.js 18+ (recommended)
- npm (or `pnpm`/`yarn` if you prefer)

**Install & run (development)**

Open a terminal in the project root and run:

```powershell
npm install
npm run dev
```

This starts the Vite dev server (default: http://localhost:5173).

**Build & preview**

```powershell
npm run build
npm run preview
```

`npm run build` creates a production bundle in `dist/`. `npm run preview` serves the built output locally.

**Project structure (high level)**

- `src/` — application source
  - `main.tsx`, `App.tsx` — app entry and routing
  - `components/` — UI components and `ui/` primitives
  - `pages/` — route pages (`Dashboard`, `Landing`, etc.)
  - `lib/` — helpers such as `abi.ts`, `contract.ts`, `utils.ts`

**Notes & next steps**

- If you plan to enable on-chain interactions, configure provider keys and environment variables and review `src/lib/contract.ts`.
- Add a `.env` or `.env.local` for secrets, API keys, or provider URLs and ensure they're excluded from source control.
- Consider adding README sections for deployment (Vercel/Netlify/Azure) if you plan to host the frontend.

**Contributing**

- Open issues or PRs. Keep changes focused and add tests where appropriate.

---
