import express, { Application, Request, Response } from 'express';
import { deleteRecord, insertRecord, selectRecord, selectRecords } from './repos/database.repo';
import path from "path";
import cors from "cors";
import morgan from "morgan";
import { LOGO, VERSION } from './constants';

const app: Application = express();
const port = Number(process.env.APP_PORT) || 3000;
const host = process.env.APP_HOST || "127.0.0.1";

app.use(cors());
app.use(morgan("combined"));

// Documentation
app.get(["/docs", "/llms.txt", "/AGENTS.md", "/SKILL.md"], (req: Request, res: Response) => {
  return res.type("text/markdown").sendFile(path.join(process.cwd(), "DOCS.md"));
});

// List records
app.get("/v1/:db", async (req: Request<{ db?: string }>, res: Response) => {
  const { db } = req.params;
  if (!db) return res.status(400).json({ error: "Invalid parameters" });
  if (db.length > 64) return res.status(400).json({ error: "Database name is too long. Maximum 64 characters." });

  try {
    const records = await selectRecords(db);
    return res.status(200).json(records);
  } catch (error) {
    console.error(error);
    return res.sendStatus(500)
  }
});

// Retrieve record
app.get("/v1/:db/:key", async (req: Request<{ db?: string; key?: string }>, res: Response) => {
  const { db, key } = req.params;
  if (!db || !key) return res.status(400).json({ error: "Invalid parameters" });
  if (db.length > 64) return res.status(400).json({ error: "Database name is too long. Maximum 64 characters." });
  if (key.length > 32) return res.status(400).json({ error: "Key name is too long. Maximum 32 characters." })

  try {
    const record = await selectRecord(db, key);
    if (!record) {
      return res.sendStatus(404);
    }

    res.set({
      "Content-Type": record.contentType,
      "X-Created-At": record.createdAt.toUTCString(),
      "X-Updated-At": record.updatedAt.toUTCString(),
    });

    return res.status(200).contentType(record.contentType).send(record.value);
  } catch (error) {
    console.error(error);
    return res.sendStatus(500);
  }
});

// Create or update record
app.put("/v1/:db/:key", express.raw({ type: "*/*", limit: "5mb" }), async (req: Request<{ db?: string; key?: string }>, res: Response) => {
  const { db, key } = req.params;
  if (!db || !key) return res.status(400).json({ error: "Invalid parameters" });
  if (db.length > 64) return res.status(400).json({ error: "Database name is too long. Maximum 64 characters." });
  if (key.length > 32) return res.status(400).json({ error: "Key name is too long. Maximum 32 characters." })

  const contentType = req.headers["content-type"] ?? "application/octet-stream";

  if (!Buffer.isBuffer(req.body) || req.body.length === 0) {
    return res.status(400).json({ error: "Expected binary request body." });
  }

  try {
    await insertRecord(db, key, contentType, req.body);
    return res.sendStatus(201);
  } catch (error) {
    console.error(error);
    return res.sendStatus(500)
  }
});

// Create or update record
app.delete("/v1/:db/:key", async (req: Request<{ db?: string; key?: string }>, res: Response) => {
  const { db, key } = req.params;
  if (!db || !key) return res.status(400).json({ error: "Invalid parameters" });
  if (db.length > 64) return res.status(400).json({ error: "Database name is too long. Maximum 64 characters." });
  if (key.length > 32) return res.status(400).json({ error: "Key name is too long. Maximum 32 characters." })

  try {
    await deleteRecord(db, key);
    return res.sendStatus(200);
  } catch (error) {
    console.error(error);
    return res.sendStatus(500)
  }
});

// Start server
app.listen(port, host, () => {
  console.log(LOGO + ` v${VERSION}`);
  console.log(`Server is running at http://${host}:${port}`);
});