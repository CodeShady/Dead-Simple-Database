import { and, desc, eq } from "drizzle-orm";
import { db } from "../database";
import { records } from "../database/schema";

/**
 * Select a list of all records in a database
 */
export const selectRecords = async (database: string) => {
  const items = await db.select({
    key: records.key
  }).from(records).where(eq(records.database, database)).orderBy(desc(records.createdAt));
  return items.map(i => i.key);
};

/**
 * Insert a record in a database
 * 
 * If already exists, item will be overwritten!
 */
export const insertRecord = async (database: string, key: string, contentType: string, value: Buffer) => {
  await db.insert(records).values({
    database: database,
    key: key,
    value: value,
    contentType: contentType,
  }).onConflictDoUpdate({
    target: [records.database, records.key],
    set: {
      value,
      contentType,
      updatedAt: new Date(Date.now())
    }
  });
};

/**
 * Select a record from the database
 */
export const selectRecord = async (database: string, key: string) => {
  const [record] = await db.select().from(records).where(and(
    eq(records.database, database),
    eq(records.key, key),
  ));
  return record;
};

/**
 * Delete a record from the database
 */
export const deleteRecord = async (database: string, key: string) => {
  await db.delete(records).where(and(
    eq(records.database, database),
    eq(records.key, key),
  ));
};