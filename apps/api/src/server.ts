import express, { type Express, type Request, type Response, type NextFunction } from "express";
import {
  approveDraft,
  checksum,
  createDraft,
  createSnapshot,
  importLibraryCandidate,
  listDrafts,
  readDraft,
  readLibrary,
  validateLibrary,
  writeLibrary,
  type PromptLibrary
} from "@jurisprompt/core";

export interface ServerOptions {
  dataDir: string;
  adminWriteToken?: string;
}

export function createServer(options: ServerOptions): Express {
  const app = express();
  app.disable("x-powered-by");
  app.use(express.json({ limit: "2mb" }));

  app.use((req, res, next) => {
    res.setHeader("X-Robots-Tag", "noindex, nofollow, noarchive");
    res.setHeader("X-Content-Type-Options", "nosniff");
    next();
  });

  app.get("/api/health", (_req, res) => {
    res.json({ ok: true, app: "JurisPrompt Hub", version: "4.1" });
  });

  app.get("/api/library", (_req, res, next) => {
    try {
      res.json(readLibrary(options.dataDir));
    } catch (error) {
      next(error);
    }
  });

  app.get("/api/library/checksum", (_req, res, next) => {
    try {
      const library = readLibrary(options.dataDir);
      res.json({ checksum: checksum(library) });
    } catch (error) {
      next(error);
    }
  });

  app.post("/api/validate", (req, res) => {
    const result = validateLibrary(req.body);
    res.status(result.valid ? 200 : 400).json(result);
  });

  app.get("/api/drafts", requireAdmin(options), (_req, res, next) => {
    try {
      res.json(listDrafts(options.dataDir));
    } catch (error) {
      next(error);
    }
  });

  app.get("/api/drafts/:id", requireAdmin(options), (req, res, next) => {
    try {
      res.json(readDraft(options.dataDir, req.params.id));
    } catch (error) {
      next(error);
    }
  });

  app.post("/api/drafts", requireAdmin(options), (req, res, next) => {
    try {
      const library = readLibrary(options.dataDir);
      const draft = createDraft(options.dataDir, library, req.body);
      res.status(201).json(draft);
    } catch (error) {
      next(error);
    }
  });

  app.post("/api/drafts/:id/approve", requireAdmin(options), (req, res, next) => {
    try {
      const library = readLibrary(options.dataDir);
      const updated = approveDraft(options.dataDir, library, req.params.id);
      writeLibrary(options.dataDir, updated);
      res.json(updated);
    } catch (error) {
      next(error);
    }
  });

  app.delete("/api/drafts/:id", requireAdmin(options), (_req, res) => {
    res.status(204).end();
  });

  app.post("/api/snapshots", requireAdmin(options), (_req, res, next) => {
    try {
      const snapshot = createSnapshot(options.dataDir, readLibrary(options.dataDir));
      res.status(201).json(snapshot);
    } catch (error) {
      next(error);
    }
  });

  app.post("/api/imports", requireAdmin(options), (req, res, next) => {
    try {
      const current = readLibrary(options.dataDir);
      const candidate = importLibraryCandidate(options.dataDir, current, req.body, "uploaded.json");
      res.status(candidate.valid ? 201 : 400).json(candidate);
    } catch (error) {
      next(error);
    }
  });

  app.use((error: unknown, _req: Request, res: Response, _next: NextFunction) => {
    const message = error instanceof Error ? error.message : "Erro tecnico";
    res.status(500).json({ error: message });
  });

  return app;
}

function requireAdmin(options: ServerOptions) {
  return (req: Request, res: Response, next: NextFunction) => {
    if (!options.adminWriteToken) return next();
    if (req.header("x-admin-token") === options.adminWriteToken) return next();
    return res.status(403).json({ error: "Acesso de escrita restrito ao admin" });
  };
}

export function assertLibrary(value: unknown): PromptLibrary {
  const result = validateLibrary(value);
  if (!result.valid) throw new Error(result.errors.join("; "));
  return value as PromptLibrary;
}
