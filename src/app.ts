import express, { Application, Request, Response } from 'express';
import { insertRecord, selectRecord, selectRecords } from './repos/database.repo';

const app: Application = express();
const port = 3000;

// app.use(express.json());

// List records
app.get("/v1/:db", async (req: Request<{ db?: string }>, res: Response) => {
  const database = req.params.db;
  if (!database) {
    return res.status(404);
  }
  const records = await selectRecords(database);
  return res.status(200).json(records);
});

// Retrieve record
app.get("/v1/:db/:key", async (req: Request<{ db?: string; key?: string }>, res: Response) => {
  const { db, key } = req.params;

  if (!db || !key) {
    return res.status(400);
  }

  const record = await selectRecord(db, key);

  return res.status(200).contentType(record.contentType).send(record.value);
});

// Retrieve record metadata
app.get("/v1/:db/:key/metadata", async (req: Request<{ db?: string; key?: string }>, res: Response) => { });

// Create or update record
app.put("/v1/:db/:key", express.raw({ type: "*/*", limit: "10mb" }), async (req: Request<{ db?: string; key?: string }>, res: Response) => {
  const { db, key } = req.params;

  if (!db || !key) {
    return res.status(400);
  }

  if (!Buffer.isBuffer(req.body)) {
    return res.status(400).json({
      error: "Expected binary request body.",
    });
  }

  // const value = Buffer.from(req.body);
  const contentType = req.headers["content-type"] ?? "application/octet-stream";

  const record = await insertRecord(db, key, contentType, req.body);

  return res.sendStatus(200);
});


app.listen(port, () => {
  console.log(`Server is running on port ${port}`);
});