import type { Chapter, PromptBlock, PromptLibrary, ValidationResult } from "./types.js";

const REQUIRED_BLOCK_TYPES = new Set(["analysis", "full", "compact", "checklist", "command"]);

export function isPromptLibrary(value: unknown): value is PromptLibrary {
  return validateLibrary(value).valid;
}

export function validateLibrary(value: unknown): ValidationResult {
  const errors: string[] = [];

  if (!isRecord(value)) {
    return { valid: false, errors: ["library must be an object"] };
  }

  if (!Array.isArray(value.features)) {
    errors.push("features must be an array");
  }

  if (!Array.isArray(value.chapters)) {
    errors.push("chapters must be an array");
    return { valid: false, errors };
  }
  if (value.chapters.length === 0) {
    errors.push("chapters must not be empty");
  }

  const chapterIds = new Set<string>();
  value.chapters.forEach((chapterValue, chapterIndex) => {
    if (!isRecord(chapterValue)) {
      errors.push(`chapter ${chapterIndex} must be an object`);
      return;
    }

    const chapterId = getString(chapterValue.id);
    if (!chapterId) errors.push(`chapter ${chapterIndex} missing id`);
    if (chapterId && chapterIds.has(chapterId)) errors.push(`duplicate chapter id: ${chapterId}`);
    if (chapterId) chapterIds.add(chapterId);

    if (!getString(chapterValue.title)) errors.push(`chapter ${chapterId || chapterIndex} missing title`);
    if (!getString(chapterValue.module)) errors.push(`chapter ${chapterId || chapterIndex} missing module`);
    if (!Array.isArray(chapterValue.blocks)) {
      errors.push(`chapter ${chapterId || chapterIndex} missing blocks`);
      return;
    }

    const blockIds = new Set<string>();
    chapterValue.blocks.forEach((blockValue, blockIndex) => {
      if (!isRecord(blockValue)) {
        errors.push(`block ${blockIndex} in ${chapterId || chapterIndex} must be an object`);
        return;
      }

      const blockId = getString(blockValue.id);
      if (!blockId) errors.push(`block ${blockIndex} in ${chapterId || chapterIndex} missing id`);
      if (blockId && blockIds.has(blockId)) errors.push(`duplicate block id in ${chapterId}: ${blockId}`);
      if (blockId) blockIds.add(blockId);
      if (!getString(blockValue.title)) errors.push(`block ${blockId || blockIndex} missing title`);
      if (!getString(blockValue.type)) errors.push(`block ${blockId || blockIndex} missing type`);
      if (getString(blockValue.type) && !REQUIRED_BLOCK_TYPES.has(getString(blockValue.type))) {
        errors.push(`block ${blockId || blockIndex} has unsupported type: ${getString(blockValue.type)}`);
      }
      if (!getString(blockValue.text).trim()) errors.push(`block ${blockId || blockIndex} has empty text`);
    });
  });

  return { valid: errors.length === 0, errors };
}

export function countBlocks(library: Pick<PromptLibrary, "chapters">): number {
  return library.chapters.reduce((total, chapter) => total + chapter.blocks.length, 0);
}

export function findChapter(library: Pick<PromptLibrary, "chapters">, id: string): Chapter | undefined {
  return library.chapters.find((chapter) => chapter.id === id);
}

export function findBlock(chapter: Chapter, blockIdOrType: string): PromptBlock | undefined {
  return chapter.blocks.find((block) => block.id === blockIdOrType || block.type === blockIdOrType);
}

export function getOperationalBlocks(chapter: Chapter): PromptBlock[] {
  return chapter.blocks.filter((block) => block.type !== "analysis");
}

export function getEditorialBlocks(chapter: Chapter): PromptBlock[] {
  return chapter.blocks.filter((block) => block.type === "analysis");
}

export function getTags(chapter: Chapter): string[] {
  return [chapter.tag, ...(chapter.tags ?? [])].filter((tag): tag is string => Boolean(tag));
}

export function searchChapters(library: Pick<PromptLibrary, "chapters">, query: string): Chapter[] {
  const terms = normalize(query).split(/\s+/).filter(Boolean);
  if (terms.length === 0) return library.chapters;

  return library.chapters.filter((chapter) => {
    const normalized = normalize([chapter.title, chapter.module, chapter.tag, ...(chapter.tags ?? [])].join(" "));
    const searchable = `${normalized} ${normalized.replace(/\bcivel\b/g, "civil")}`;
    return terms.every((term) => searchable.includes(term));
  });
}

export function groupChaptersByModule(library: Pick<PromptLibrary, "chapters">): Map<string, Chapter[]> {
  return groupBy(library.chapters, (chapter) => chapter.module || "Sem modulo");
}

export function groupChaptersByActType(library: Pick<PromptLibrary, "chapters">): Map<string, Chapter[]> {
  return groupBy(library.chapters, (chapter) => chapter.actType || "Sem tipo de ato");
}

export function sortChapters(chapters: Chapter[]): Chapter[] {
  return [...chapters].sort((a, b) => (a.order ?? 999) - (b.order ?? 999) || a.title.localeCompare(b.title));
}

export function normalize(value: string): string {
  return repairMojibake(value)
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[çÇ]/g, (match) => (match === "Ç" ? "C" : "c"))
    .toLowerCase()
    .replace(/[^\p{L}\p{N}]+/gu, " ")
    .trim();
}

function repairMojibake(value: string): string {
  return value
    .replace(/Ã§/g, "c")
    .replace(/Ã‡/g, "C")
    .replace(/Ã¡|Ã |Ã£|Ã¢|Ã€/g, "a")
    .replace(/ÃÁ|Ã€|Ãƒ|Ã‚/g, "A")
    .replace(/Ã©|Ã¨|Ãª/g, "e")
    .replace(/Ã‰|Ãˆ|ÃŠ/g, "E")
    .replace(/Ã­|Ã¬/g, "i")
    .replace(/Ã|ÃŒ/g, "I")
    .replace(/Ã³|Ã²|Ã´|Ãµ/g, "o")
    .replace(/Ã“|Ã’|Ã”|Ã•/g, "O")
    .replace(/Ãº|Ã¹/g, "u")
    .replace(/Ãš|Ã™/g, "U")
    .replace(/Âª/g, "a")
    .replace(/Âº/g, "o")
    .replace(/Â/g, "");
}

function groupBy<T>(items: T[], getKey: (item: T) => string): Map<string, T[]> {
  const groups = new Map<string, T[]>();
  for (const item of items) {
    const key = getKey(item);
    groups.set(key, [...(groups.get(key) ?? []), item]);
  }
  return groups;
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

function getString(value: unknown): string {
  return typeof value === "string" ? value : "";
}
