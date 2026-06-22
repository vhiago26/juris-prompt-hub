import { describe, expect, it } from "vitest";
import { existsSync, mkdtempSync, readdirSync, readFileSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import libraryFixture from "../../../data/library.v4.json" assert { type: "json" };
import {
  approveDraft,
  countBlocks,
  compareLibraries,
  createDraft,
  createSnapshot,
  importLibraryCandidate,
  readDraft,
  validateLibrary
} from "./index.js";

describe("file-backed admin workflows", () => {
  it("creates and approves a block draft", () => {
    const root = mkdtempSync(join(tmpdir(), "jurisprompt-draft-"));
    try {
      const draft = createDraft(root, libraryFixture, {
        createdBy: "admin@example.com",
        target: "block",
        chapterId: "cap1",
        blockId: libraryFixture.chapters[1].blocks[0].id,
        newValue: { text: "Texto revisado por humano." }
      });

      const approved = approveDraft(root, libraryFixture, draft.id);
      const chapter = approved.chapters.find((item) => item.id === "cap1")!;

      expect(chapter.blocks[0].text).toBe("Texto revisado por humano.");
      expect(validateLibrary(approved).valid).toBe(true);
    } finally {
      rmSync(root, { recursive: true, force: true });
    }
  });

  it("creates a snapshot with JSON and markdown report", () => {
    const root = mkdtempSync(join(tmpdir(), "jurisprompt-snapshot-"));
    try {
      const snapshot = createSnapshot(root, libraryFixture, new Date("2026-06-22T10:00:00Z"));
      const report = readFileSync(snapshot.reportPath, "utf8");

      expect(snapshot.libraryPath.endsWith("library.json")).toBe(true);
      expect(report).toContain("Checksum");
      expect(report).toContain("228");
    } finally {
      rmSync(root, { recursive: true, force: true });
    }
  });

  it("approves safe chapter metadata without changing library structure", () => {
    const root = mkdtempSync(join(tmpdir(), "jurisprompt-metadata-"));
    try {
      const draft = createDraft(root, libraryFixture, {
        createdBy: "admin@example.com",
        target: "chapter_metadata",
        chapterId: "cap1",
        newValue: { title: "Titulo revisado", tags: ["triagem", "civel"] }
      });

      const approved = approveDraft(root, libraryFixture, draft.id);
      const chapter = approved.chapters.find((item) => item.id === "cap1")!;

      expect(chapter.title).toBe("Titulo revisado");
      expect(chapter.blocks).toHaveLength(libraryFixture.chapters[1].blocks.length);
      expect(approved.chapters).toHaveLength(26);
      expect(countBlocks(approved)).toBe(228);
      expect(validateLibrary(approved).valid).toBe(true);
    } finally {
      rmSync(root, { recursive: true, force: true });
    }
  });

  it("rejects chapter metadata drafts that try to change blocks or ids", () => {
    const root = mkdtempSync(join(tmpdir(), "jurisprompt-metadata-reject-"));
    try {
      const blocksDraft = createDraft(root, libraryFixture, {
        createdBy: "admin@example.com",
        target: "chapter_metadata",
        chapterId: "cap1",
        newValue: { blocks: [] }
      });
      const idDraft = createDraft(root, libraryFixture, {
        createdBy: "admin@example.com",
        target: "chapter_metadata",
        chapterId: "cap1",
        newValue: { id: "cap1-mutado" }
      });

      expect(() => approveDraft(root, libraryFixture, blocksDraft.id)).toThrow(/campo proibido/i);
      expect(() => approveDraft(root, libraryFixture, idDraft.id)).toThrow(/campo proibido/i);
      expect(libraryFixture.chapters[1].blocks).toHaveLength(9);
      expect(countBlocks(libraryFixture)).toBe(228);
    } finally {
      rmSync(root, { recursive: true, force: true });
    }
  });

  it("rejects malicious draft ids before resolving files", () => {
    const root = mkdtempSync(join(tmpdir(), "jurisprompt-traversal-"));
    try {
      expect(() => readDraft(root, "../library")).toThrow(/id de rascunho invalido/i);
      expect(() => readDraft(root, "%2e%2e%2flibrary")).toThrow(/id de rascunho invalido/i);
      expect(() => approveDraft(root, libraryFixture, "..\\library")).toThrow(/id de rascunho invalido/i);
    } finally {
      rmSync(root, { recursive: true, force: true });
    }
  });

  it("rejects invalid imports and compares valid candidates", () => {
    const root = mkdtempSync(join(tmpdir(), "jurisprompt-import-"));
    try {
      const invalid = importLibraryCandidate(root, libraryFixture, { features: [], chapters: [] });
      const valid = importLibraryCandidate(root, libraryFixture, {
        ...libraryFixture,
        version: "4.0-test"
      });

      expect(invalid.valid).toBe(false);
      expect(existsSync(join(root, "imports")) ? readdirSync(join(root, "imports")) : []).toHaveLength(1);
      expect(valid.valid).toBe(true);
      expect(valid.comparison).toEqual(compareLibraries(libraryFixture, { ...libraryFixture, version: "4.0-test" }));
    } finally {
      rmSync(root, { recursive: true, force: true });
    }
  });

  it("does not write invalid import candidates to disk", () => {
    const root = mkdtempSync(join(tmpdir(), "jurisprompt-invalid-import-"));
    try {
      const invalid = importLibraryCandidate(root, libraryFixture, { features: [], chapters: [] });

      expect(invalid.valid).toBe(false);
      expect(existsSync(join(root, "imports")) ? readdirSync(join(root, "imports")) : []).toHaveLength(0);
    } finally {
      rmSync(root, { recursive: true, force: true });
    }
  });
});
