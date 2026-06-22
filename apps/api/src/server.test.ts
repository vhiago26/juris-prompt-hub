import { describe, expect, it } from "vitest";
import { existsSync, mkdtempSync, readdirSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import request from "supertest";
import libraryFixture from "../../../data/library.v4.json" assert { type: "json" };
import { createServer } from "./server.js";

describe("api server", () => {
  it("serves health, library, checksum, validation, snapshot, and protected drafts", async () => {
    const app = createServer({
      dataDir: "data",
      adminWriteToken: "secret"
    });

    await request(app).get("/api/health").expect(200).expect((res) => {
      expect(res.body.ok).toBe(true);
    });

    await request(app).get("/api/library").expect(200).expect((res) => {
      expect(res.body.chapters).toHaveLength(26);
    });

    await request(app).get("/api/library/checksum").expect(200).expect((res) => {
      expect(res.body.checksum).toMatch(/^[a-f0-9]{64}$/);
    });

    await request(app).post("/api/validate").send({ features: [], chapters: [] }).expect(400);
    await request(app).post("/api/drafts").send({}).expect(403);
  });

  it("keeps read routes public while failing closed for writes when admin token is missing in production", async () => {
    const root = createDataDir();
    const oldNodeEnv = process.env.NODE_ENV;
    process.env.NODE_ENV = "production";
    try {
      const app = createServer({ dataDir: root });

      await request(app).get("/api/library").expect(200).expect((res) => {
        expect(res.body.chapters).toHaveLength(26);
      });

      await request(app)
        .post("/api/drafts")
        .send({
          createdBy: "admin@example.com",
          target: "block",
          chapterId: "cap1",
          blockId: libraryFixture.chapters[1].blocks[0].id,
          newValue: { text: "nao deve gravar" }
        })
        .expect(503);

      expect(existsSync(join(root, "drafts")) ? readdirSync(join(root, "drafts")) : []).toHaveLength(0);
    } finally {
      process.env.NODE_ENV = oldNodeEnv;
      rmSync(root, { recursive: true, force: true });
    }
  });

  it("rejects malicious draft ids and deletes drafts from listings", async () => {
    const root = createDataDir();
    try {
      const app = createServer({ dataDir: root, adminWriteToken: "secret" });
      const draftResponse = await request(app)
        .post("/api/drafts")
        .set("x-admin-token", "secret")
        .send({
          createdBy: "admin@example.com",
          target: "block",
          chapterId: "cap1",
          blockId: libraryFixture.chapters[1].blocks[0].id,
          newValue: { text: "rascunho descartavel" }
        })
        .expect(201);

      await request(app).get("/api/drafts/%2e%2e%5clibrary").set("x-admin-token", "secret").expect(400);
      await request(app).delete(`/api/drafts/${draftResponse.body.id}`).set("x-admin-token", "secret").expect(204);
      await request(app).get("/api/drafts").set("x-admin-token", "secret").expect(200).expect((res) => {
        expect(res.body).toEqual([]);
      });
      await request(app).delete(`/api/drafts/${draftResponse.body.id}`).set("x-admin-token", "secret").expect(404);
    } finally {
      rmSync(root, { recursive: true, force: true });
    }
  });
});

function createDataDir(): string {
  const root = mkdtempSync(join(tmpdir(), "jurisprompt-api-"));
  writeFileSync(join(root, "library.json"), JSON.stringify(libraryFixture, null, 2), "utf8");
  return root;
}
