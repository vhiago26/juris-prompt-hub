import { createHash, randomUUID } from "node:crypto";
import { existsSync, mkdirSync, readdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { countBlocks, validateLibrary } from "./library.js";
import type { DraftChange, ImportCandidate, ImportComparison, PromptLibrary, SnapshotResult } from "./types.js";

export function checksum(value: unknown): string {
  const text = typeof value === "string" ? value : stableJson(value);
  return createHash("sha256").update(text).digest("hex");
}

export function readLibrary(dataDir: string): PromptLibrary {
  const path = join(dataDir, "library.json");
  const fallbackPath = join(dataDir, "library.v4.json");
  const text = readFileSync(existsSync(path) ? path : fallbackPath, "utf8");
  return JSON.parse(text) as PromptLibrary;
}

export function writeLibrary(dataDir: string, library: PromptLibrary): void {
  ensureDir(dataDir);
  writeFileSync(join(dataDir, "library.json"), stableJson(library), "utf8");
}

export function createDraft(
  dataDir: string,
  library: PromptLibrary,
  input: Omit<DraftChange, "id" | "createdAt" | "oldValue" | "status">
): DraftChange {
  const chapter = library.chapters.find((item) => item.id === input.chapterId);
  if (!chapter) throw new Error("Capitulo nao encontrado");

  const oldValue =
    input.target === "block"
      ? chapter.blocks.find((block) => block.id === input.blockId)
      : omitChapterBlocks(chapter);

  if (!oldValue) throw new Error("Alvo do rascunho nao encontrado");

  const draft: DraftChange = {
    ...input,
    id: randomUUID(),
    createdAt: new Date().toISOString(),
    oldValue,
    status: "draft"
  };

  const draftsDir = join(dataDir, "drafts");
  ensureDir(draftsDir);
  writeFileSync(join(draftsDir, `${draft.id}.json`), stableJson(draft), "utf8");
  return draft;
}

export function approveDraft(dataDir: string, library: PromptLibrary, draftId: string): PromptLibrary {
  const draft = readDraft(dataDir, draftId);
  if (draft.status !== "draft") throw new Error("Rascunho nao esta em estado draft");

  const updated: PromptLibrary = structuredClone(library);
  const chapter = updated.chapters.find((item) => item.id === draft.chapterId);
  if (!chapter) throw new Error("Capitulo nao encontrado");

  if (draft.target === "block") {
    const blockIndex = chapter.blocks.findIndex((block) => block.id === draft.blockId);
    if (blockIndex < 0) throw new Error("Bloco nao encontrado");
    chapter.blocks[blockIndex] = {
      ...chapter.blocks[blockIndex],
      ...(draft.newValue as Record<string, unknown>),
      updatedAt: new Date().toISOString()
    };
  } else {
    Object.assign(chapter, draft.newValue, {
      revision: {
        version: chapter.revision?.version ?? updated.version,
        status: "approved",
        updatedAt: new Date().toISOString()
      }
    });
  }

  const validation = validateLibrary(updated);
  if (!validation.valid) throw new Error(validation.errors.join("; "));

  const approvedDraft: DraftChange = { ...draft, status: "approved" };
  writeFileSync(join(dataDir, "drafts", `${draft.id}.json`), stableJson(approvedDraft), "utf8");
  return updated;
}

export function readDraft(dataDir: string, draftId: string): DraftChange {
  return JSON.parse(readFileSync(join(dataDir, "drafts", `${draftId}.json`), "utf8")) as DraftChange;
}

export function listDrafts(dataDir: string): DraftChange[] {
  const draftsDir = join(dataDir, "drafts");
  if (!existsSync(draftsDir)) return [];
  return readdirSync(draftsDir)
    .filter((file) => file.endsWith(".json"))
    .map((file) => JSON.parse(readFileSync(join(draftsDir, file), "utf8")) as DraftChange)
    .sort((a, b) => b.createdAt.localeCompare(a.createdAt));
}

export function createSnapshot(dataDir: string, library: PromptLibrary, now = new Date()): SnapshotResult {
  const id = formatTimestamp(now);
  const directory = join(dataDir, "snapshots", id);
  ensureDir(directory);
  const libraryPath = join(directory, "library.json");
  const reportPath = join(directory, "snapshot_report.md");
  const libraryChecksum = checksum(library);
  writeFileSync(libraryPath, stableJson(library), "utf8");
  writeFileSync(
    reportPath,
    [
      "# Snapshot JurisPrompt Hub v4.1",
      "",
      `- Data: ${now.toISOString()}`,
      `- Versao: ${library.version}`,
      `- Produto: ${library.productName}`,
      `- Checksum: ${libraryChecksum}`,
      `- Capitulos: ${library.chapters.length}`,
      `- Blocos: ${countBlocks(library)}`,
      ""
    ].join("\n"),
    "utf8"
  );

  return { id, createdAt: now.toISOString(), checksum: libraryChecksum, directory, libraryPath, reportPath };
}

export function importLibraryCandidate(
  dataDir: string,
  currentLibrary: PromptLibrary,
  candidate: unknown,
  filename = "import.json"
): ImportCandidate {
  const validation = validateLibrary(candidate);
  const id = randomUUID();
  const createdAt = new Date().toISOString();
  const importsDir = join(dataDir, "imports");
  ensureDir(importsDir);

  const result: ImportCandidate = {
    id,
    createdAt,
    filename,
    checksum: checksum(candidate),
    valid: validation.valid,
    validationErrors: validation.errors,
    comparison: validation.valid ? compareLibraries(currentLibrary, candidate as PromptLibrary) : undefined
  };

  writeFileSync(join(importsDir, `${id}.json`), stableJson({ result, candidate }), "utf8");
  return result;
}

export function compareLibraries(current: PromptLibrary, imported: PromptLibrary): ImportComparison {
  const currentIds = new Set(current.chapters.map((chapter) => chapter.id));
  const importedIds = new Set(imported.chapters.map((chapter) => chapter.id));
  const addedChapterIds = imported.chapters.filter((chapter) => !currentIds.has(chapter.id)).map((chapter) => chapter.id);
  const removedChapterIds = current.chapters.filter((chapter) => !importedIds.has(chapter.id)).map((chapter) => chapter.id);
  const changedChapterIds = imported.chapters
    .filter((chapter) => {
      const old = current.chapters.find((item) => item.id === chapter.id);
      return old && stableJson(old) !== stableJson(chapter);
    })
    .map((chapter) => chapter.id);

  return {
    currentVersion: current.version,
    importedVersion: imported.version,
    currentChapters: current.chapters.length,
    importedChapters: imported.chapters.length,
    currentBlocks: countBlocks(current),
    importedBlocks: countBlocks(imported),
    addedChapterIds,
    removedChapterIds,
    changedChapterIds
  };
}

export function stableJson(value: unknown): string {
  return `${JSON.stringify(value, null, 2)}\n`;
}

function ensureDir(path: string): void {
  mkdirSync(path, { recursive: true });
}

function formatTimestamp(date: Date): string {
  return date.toISOString().replace(/[-:]/g, "").replace(/\.\d{3}Z$/, "").replace("T", "_");
}

function omitChapterBlocks(chapter: PromptLibrary["chapters"][number]): Omit<PromptLibrary["chapters"][number], "blocks"> {
  const { blocks: _blocks, ...metadata } = chapter;
  return metadata;
}
