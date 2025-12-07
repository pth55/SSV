# Secure Student Vault

Simple React + TypeScript app (Vite) for uploading, viewing and managing student files pinned to IPFS.

Quick facts

- Minimal UI built with Tailwind + shadcn/Radix primitives
- Files are pinned to IPFS and registered on-chain (helpers in `src/lib/contract.ts`)
- Downloads and viewing use short-lived Pinata signed URLs (generated from `VITE_PINATA_JWT`) to speed up access and avoid slow public gateway fetches

Install & run

```powershell
npm install
npm run dev
```

Build & preview

```powershell
npm run build
npm run preview
```

Environment (local)

Create `.env.local` with these values (do NOT commit secrets):

- `VITE_CONTRACT_ADDRESS` — optional override for on-chain contract
- `VITE_PINATA_API_KEY` — Pinata API key (used for uploads)
- `VITE_PINATA_SECRET_KEY` — Pinata secret (used for uploads)
- `VITE_PINATA_GATEWAY_URL` — your Pinata gateway domain (e.g. `your-gateway.mypinata.cloud`)
- `VITE_PINATA_JWT` — JWT used to request short-lived signed URLs (used for view/download)

Files & features

- `src/components/UploadZone.tsx` — drag & drop uploader
- `src/components/FileCard.tsx` — file listing with Open (signed link, 10s) and Download (signed link, blob download)
- `src/pages/Dashboard.tsx` — file list, simple filters and sort

Notes

- Keep `.env.local` out of git. The app uses `VITE_PINATA_JWT` to create signed download/view links; increase link expiry in code if needed.
- For very large downloads the app fetches the file as a blob for direct download — consider streaming or server-side proxy for huge files.

That's it — run the dev server and test Upload / Open / Download from the Dashboard.
