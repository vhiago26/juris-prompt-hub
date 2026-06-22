import { findBlock, findChapter } from "./library.js";
import type { BuiltPrompt, PromptLibrary } from "./types.js";

const EXTERNAL_WARNING =
  "Texto preparado para uso externo. Conferir variaveis e remover dados sensiveis antes do envio.";

export function buildPrompt(library: PromptLibrary, chapterId: string, blockIdOrType: string): BuiltPrompt {
  const baseChapter = findChapter(library, "cap0");
  const chapter = findChapter(library, chapterId);
  if (!baseChapter) throw new Error("Capitulo 0 nao encontrado");
  if (!chapter) throw new Error(`Capitulo nao encontrado: ${chapterId}`);

  const block = findBlock(chapter, blockIdOrType);
  if (!block || block.type === "analysis") throw new Error("Bloco operacional nao encontrado");

  const baseText = baseChapter.blocks
    .map((item) => item.text)
    .join("\n\n");

  return {
    baseChapter,
    chapter,
    block,
    text: `${baseText}\n\n---\n\n${block.text}`.trim()
  };
}

export function createMinimalMode(compactText: string): string {
  const lines = compactText
    .split(/\n+/)
    .map((line) => line.trim())
    .filter(Boolean);
  const selected = lines.filter((line) => /objetivo|sigilo|antialucina|estrutura|saida|dados|sensivel/i.test(line));
  const source = selected.length > 0 ? selected : lines.slice(0, 3);
  return [
    "Modo minimo:",
    ...source.map((line) => `- ${line.replace(/\s+/g, " ").slice(0, 180)}`),
    "- Preserve termos juridicos essenciais e revise antes de usar."
  ].join("\n");
}

export function createSafeExternalMode(text: string, options: { keepPlaceholders?: boolean } = {}): string {
  const placeholderPattern = options.keepPlaceholders ? /(?!)/g : /\{?\bNOME[_\s-]*MAGISTRADO\b\}?/gi;
  const sanitized = text
    .replace(placeholderPattern, "[removido]")
    .replace(/\bgabinete\b/gi, "unidade responsavel")
    .replace(/\bpadrao redacional interno\b/gi, "padrao redacional aplicavel")
    .replace(/\brotina interna\b/gi, "procedimento aplicavel")
    .replace(/\bfecho interno\b/gi, "fecho")
    .replace(/\s{3,}/g, " ")
    .trim();

  return `${EXTERNAL_WARNING}\n\n${sanitized}`;
}
