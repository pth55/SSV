# Contributing to Secure Student Vault

Thanks for your interest in contributing! This document explains the basic workflow, expectations, and commands to get started.

Getting started

- Fork the repository and create a feature branch from `main`.
- Name branches using descriptive slugs, e.g. `feature/upload-progress`, `fix/navbar-active-link`.
- Make small, focused commits with clear messages.

Commit messages

- Use present-tense, short summary in the first line, e.g. `Add upload progress indicator`.
- If needed, add a brief description body after a blank line for context.

Development workflow

- Install dependencies:

```powershell
npm install
```

- Run dev server:

```powershell
npm run dev
```

- Lint and check formatting before creating a PR:

```powershell
npm run lint
```

Code style

- This project uses TypeScript + React with Tailwind CSS and standard ESLint rules. Follow existing patterns and the `src/components/ui` primitives.
- Keep components small and reusable. Add unit tests where appropriate.

Environment and secrets

- Local secrets should be kept out of source control — copy `.env.example` to `.env.local` and populate it with real values.
- Add `.env.local` to `.gitignore` (it should already be ignored in most setups).

Pull requests

- Open a PR from your branch to `main` with a clear title and description.
- Describe what changed, why, and any manual test steps.
- Tag reviewers or assignees if requested by the project owner.

Review guidelines

- Maintain backwards compatibility for public components when possible.
- Ensure UI changes have screenshots or a brief demo description.
- Address review comments promptly or discuss alternatives in the PR.

CI / tests

- If tests are added to the project, ensure they pass locally before opening a PR.

Security

- Never commit API keys or private keys. If a secret is accidentally committed, rotate it immediately.

Thank you!

If you want help setting up the local environment or adding tests, open an issue and we can coordinate.
