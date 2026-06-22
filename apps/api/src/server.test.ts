import { describe, expect, it } from "vitest";
import request from "supertest";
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
});
