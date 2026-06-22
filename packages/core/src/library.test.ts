import { describe, expect, it } from "vitest";
import libraryFixture from "../../../data/library.v4.json" assert { type: "json" };
import {
  countBlocks,
  findChapter,
  getOperationalBlocks,
  getEditorialBlocks,
  searchChapters,
  validateLibrary
} from "./index.js";

describe("library schema and discovery", () => {
  it("validates the official v4 library metrics", () => {
    const result = validateLibrary(libraryFixture);

    expect(result.valid).toBe(true);
    expect(result.errors).toEqual([]);
    expect(libraryFixture.chapters).toHaveLength(26);
    expect(countBlocks(libraryFixture)).toBe(228);
    expect(findChapter(libraryFixture, "cap0")?.title).toContain("Cap");
  });

  it("rejects missing required fields and duplicate ids", () => {
    const invalid = {
      version: "x",
      features: [],
      chapters: [
        {
          id: "cap1",
          title: "Capitulo",
          module: "Modulo",
          blocks: [
            { id: "b1", title: "Bloco", type: "full", text: "Texto" },
            { id: "b1", title: "Duplicado", type: "full", text: "Texto" }
          ]
        }
      ]
    };

    const result = validateLibrary(invalid);

    expect(result.valid).toBe(false);
    expect(result.errors.join("\n")).toContain("duplicate block id");
  });

  it("searches chapters by title, module, and tag", () => {
    const byTitle = searchChapters(libraryFixture, "sentenca civil");
    const byModule = searchChapters(libraryFixture, "fazenda");
    const byTag = searchChapters(libraryFixture, "audiencia");

    expect(byTitle.some((chapter) => chapter.id === "cap2")).toBe(true);
    expect(byModule.some((chapter) => chapter.id === "cap15")).toBe(true);
    expect(byTag.length).toBeGreaterThan(0);
  });

  it("keeps analysis blocks in the editorial collection only", () => {
    const chapter = findChapter(libraryFixture, "cap12");

    expect(chapter).toBeDefined();
    expect(getOperationalBlocks(chapter!).every((block) => block.type !== "analysis")).toBe(true);
    expect(getEditorialBlocks(chapter!).every((block) => block.type === "analysis")).toBe(true);
  });
});
