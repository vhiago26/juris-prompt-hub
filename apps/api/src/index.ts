import { createServer } from "./server.js";

const port = Number(process.env.PORT ?? 4174);
const dataDir = process.env.DATA_DIR ?? "data";
const adminWriteToken = process.env.ADMIN_WRITE_TOKEN;

createServer({ dataDir, adminWriteToken }).listen(port, () => {
  console.log(`JurisPrompt Hub API listening on ${port}`);
});
