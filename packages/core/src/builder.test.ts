import { describe, expect, it } from "vitest";
import libraryFixture from "../../../data/library.v4.json" assert { type: "json" };
import {
  buildPrompt,
  createMinimalMode,
  createSafeExternalMode,
  exportBlockMarkdown,
  exportChapterMarkdown,
  exportPromptMarkdown,
  findChapter,
  getOperationalBlocks
} from "./index.js";

describe("prompt builder and markdown exports", () => {
  it("builds a prompt with cap0 plus the selected operational block", () => {
    const target = findChapter(libraryFixture, "cap2")!;
    const block = getOperationalBlocks(target).find((item) => item.type === "compact")!;
    const prompt = buildPrompt(libraryFixture, target.id, block.id);

    expect(prompt.text).toContain(findChapter(libraryFixture, "cap0")!.blocks[0].text.slice(0, 40));
    expect(prompt.text).toContain(block.text);
    expect(prompt.chapter.id).toBe("cap2");
    expect(prompt.block.id).toBe(block.id);
  });

  it("derives minimal mode from compact text", () => {
    const minimal = createMinimalMode("Objetivo central.\n\nExplique longamente os detalhes.\n\nMantenha sigilo e antialucinacao.");

    expect(minimal).toContain("Modo minimo");
    expect(minimal.length).toBeLessThan(260);
    expect(minimal).toContain("sigilo");
  });

  it("creates an external-safe prompt by neutralizing internal references", () => {
    const safe = createSafeExternalMode("Use o gabinete e {NOME_MAGISTRADO} conforme padrao redacional interno.");

    expect(safe).not.toContain("gabinete");
    expect(safe).not.toContain("{NOME_MAGISTRADO}");
    expect(safe).toContain("Texto preparado para uso externo");
  });

  it("exports chapter, block, and built prompt as markdown", () => {
    const chapter = findChapter(libraryFixture, "cap1")!;
    const block = getOperationalBlocks(chapter)[0];
    const built = buildPrompt(libraryFixture, chapter.id, block.id);

    expect(exportChapterMarkdown(chapter)).toContain("source: \"JurisPrompt Hub v4.1\"");
    expect(exportBlockMarkdown(chapter, block)).toContain(block.title);
    expect(exportPromptMarkdown(built)).toContain("Prompt montado");
  });
});
