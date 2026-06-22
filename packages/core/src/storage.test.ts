import { describe, expect, it } from "vitest";
import { mkdtempSync, readFileSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import libraryFixture from "../../../data/library.v4.json" assert { type: "json" };
import {
  approveDraft,
  compareLibraries,
  createDraft,
  createSnapshot,
  importLibraryCandidate,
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

  it("rejects invalid imports and compares valid candidates", () => {
    const root = mkdtempSync(join(tmpdir(), "jurisprompt-import-"));
    try {
      const invalid = importLibraryCandidate(root, libraryFixture, { features: [], chapters: [] });
      const valid = importLibraryCandidate(root, libraryFixture, {
        ...libraryFixture,
        version: "4.0-test"
      });

      expect(invalid.valid).toBe(false);
      expect(valid.valid).toBe(true);
      expect(valid.comparison).toEqual(compareLibraries(libraryFixture, { ...libraryFixture, version: "4.0-test" }));
    } finally {
      rmSync(root, { recursive: true, force: true });
    }
  });
});
