import { text, bytea, timestamp, primaryKey, unique } from "drizzle-orm/pg-core";
import { pgTable } from "drizzle-orm/pg-core";

export const records = pgTable("records", {
  database: text("database").notNull(),
  key: text("key").notNull(),
  value: bytea("value").notNull(),
  contentType: text("content-type").notNull(),
  createdAt: timestamp().defaultNow().notNull(),
  updatedAt: timestamp().defaultNow().notNull(),
}, (table) => [
  primaryKey({ columns: [table.database, table.key] }),
  unique().on(table.database, table.key),
]);
