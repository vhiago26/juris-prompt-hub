import type { BuiltPrompt, Chapter, PromptBlock } from "./types.js";

export function exportChapterMarkdown(chapter: Chapter): string {
  return [
    frontMatter(chapter.title, chapter.module, chapter.riskLabel),
    `# ${chapter.title}`,
    chapter.desc ? `\n${chapter.desc}` : "",
    ...chapter.blocks.map((block) => `\n## ${block.title}\n\nTipo: ${block.type}\n\n${block.text}`)
  ].join("\n");
}

export function exportBlockMarkdown(chapter: Chapter, block: PromptBlock): string {
  return [
    frontMatter(block.title, chapter.module, chapter.riskLabel),
    `# ${block.title}`,
    "",
    `Capitulo: ${chapter.title}`,
    `Tipo: ${block.type}`,
    "",
    block.text
  ].join("\n");
}

export function exportPromptMarkdown(prompt: BuiltPrompt): string {
  return [
    frontMatter(`Prompt montado - ${prompt.chapter.title}`, prompt.chapter.module, prompt.chapter.riskLabel),
    "# Prompt montado",
    "",
    `Capitulo base: ${prompt.baseChapter.title}`,
    `Capitulo alvo: ${prompt.chapter.title}`,
    `Bloco: ${prompt.block.title}`,
    "",
    prompt.text
  ].join("\n");
}

function frontMatter(title: string, module: string, risk = ""): string {
  return [
    "---",
    `title: "${escapeYaml(title)}"`,
    `module: "${escapeYaml(module)}"`,
    `risk: "${escapeYaml(risk)}"`,
    'source: "JurisPrompt Hub v4.1"',
    "---",
    ""
  ].join("\n");
}

function escapeYaml(value: string): string {
  return value.replace(/"/g, '\\"');
}
