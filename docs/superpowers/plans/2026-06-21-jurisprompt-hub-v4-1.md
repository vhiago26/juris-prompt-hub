# JurisPrompt Hub v4.1 Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Build the complete private JurisPrompt Hub v4.1 application from `data/library.v4.json` without adding prohibited integrations.

**Architecture:** A TypeScript monorepo with `packages/core` for schema, builder, markdown, import, snapshot, and draft logic; `apps/api` for a minimal Express file API; and `apps/web` for a React/Vite interface. Persistence stays in JSON/Markdown files under `data/`, with browser `localStorage` limited to theme, favorites, and checklist state.

**Tech Stack:** npm workspaces, TypeScript strict mode, React, Vite, Vitest, Express, Docker Compose, Nginx static web image.

---

### Task 1: Foundation

**Files:**
- Create: `package.json`, `tsconfig.base.json`
- Create: `packages/core`, `apps/api`, `apps/web`
- Create: `data/library.json` from `data/library.v4.json`

- [ ] Declare workspace scripts for install, lint, test, build, and dev.
- [ ] Add strict TypeScript configs per package.
- [ ] Add failing tests for schema metrics, builder, markdown, API, and audit persistence.
- [ ] Install dependencies.
- [ ] Implement minimal core/API/web code until those tests pass.
- [ ] Commit: `chore: criar fundacao do juris prompt hub`

### Task 2: Library And Dashboard

**Files:**
- Modify: `packages/core/src/library.ts`
- Modify: `apps/api/src/server.ts`
- Modify: `apps/web/src/App.tsx`

- [ ] Test that the library has 26 chapters, 228 blocks, `cap0`, and the expected checksum.
- [ ] Implement `GET /api/library` and `GET /api/library/checksum`.
- [ ] Render dashboard metrics, recent modules, shortcuts, and safety notice.
- [ ] Commit: `feat: carregar biblioteca v4 e dashboard inicial`

### Task 3: Navigation And Search

**Files:**
- Modify: `packages/core/src/search.ts`
- Modify: `apps/web/src/App.tsx`

- [ ] Test search by title, module, and tag.
- [ ] Implement library views by module, chapter, and act type.
- [ ] Implement chapter page with operational and editorial tabs.
- [ ] Test that `analysis` blocks only render in the editorial area.
- [ ] Commit: `feat: implementar biblioteca navegavel e busca`

### Task 4: Operational Use

**Files:**
- Modify: `packages/core/src/builder.ts`
- Modify: `packages/core/src/markdown.ts`
- Modify: `apps/web/src/App.tsx`

- [ ] Test prompt builder: `cap0` plus selected operational block.
- [ ] Test minimal mode derived from `compact`.
- [ ] Test external-safe mode removes internal references and adds a warning.
- [ ] Implement favorites and checklist state in browser-only storage.
- [ ] Implement Markdown export for chapter, block, and built prompt.
- [ ] Commit: `feat: implementar montador e modos operacionais`

### Task 5: Audit Screen

**Files:**
- Modify: `apps/web/src/App.tsx`
- Modify: `apps/web/src/storage.ts`

- [ ] Test that pasted audit content is not written to `localStorage`.
- [ ] Implement `/audit` with mandatory warning, in-memory textarea state, copy, and Markdown export.
- [ ] Clear audit text on navigation/unmount where feasible.
- [ ] Commit: `feat: criar tela de auditoria de minuta`

### Task 6: Admin Editorial

**Files:**
- Modify: `packages/core/src/drafts.ts`
- Modify: `apps/api/src/server.ts`
- Modify: `apps/web/src/App.tsx`

- [ ] Test draft creation and approval for block edits and chapter metadata.
- [ ] Require `x-admin-token` for write endpoints when `ADMIN_WRITE_TOKEN` is configured.
- [ ] Implement draft list, compare old/new, approve, and discard.
- [ ] Commit: `feat: implementar editor admin com rascunhos`

### Task 7: Imports And Snapshots

**Files:**
- Modify: `packages/core/src/imports.ts`
- Modify: `packages/core/src/snapshots.ts`
- Modify: `apps/api/src/server.ts`
- Modify: `apps/web/src/App.tsx`

- [ ] Test invalid JSON rejection.
- [ ] Test snapshot creates JSON plus Markdown report with date, version, and checksum.
- [ ] Implement import candidate persistence and comparison without auto-replacing production.
- [ ] Commit: `feat: adicionar importacao validada e snapshots`

### Task 8: Premium UI And Command Palette

**Files:**
- Modify: `apps/web/src/App.tsx`
- Modify: `apps/web/src/styles.css`

- [ ] Implement light/dark theme.
- [ ] Implement dense cards, risk badges, responsive layout, and command palette `Ctrl+K`.
- [ ] Verify no visible text overlaps at common desktop/mobile sizes where possible.
- [ ] Commit: `feat: polir interface premium e command palette`

### Task 9: Docker And Documentation

**Files:**
- Create: `Dockerfile.web`, `Dockerfile.api`, `docker-compose.yml`, `.env.example`
- Modify: `README.md`, `docs/DEPLOY_VPS.md`, `docs/SECURITY.md`, `docs/AGENTS.md`

- [ ] Add Docker images and Compose wiring for web, api, and persistent data.
- [ ] Document local run, Docker/VPS deploy, admin token, Cloudflare Access, and prohibited scope.
- [ ] Run `npm run lint`, `npm test`, `npm run build`, and `docker compose config`.
- [ ] Commit: `docs: adicionar deploy docker e documentacao operacional`
