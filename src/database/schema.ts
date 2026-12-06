import { varchar, text, bytea, timestamp, primaryKey, unique, integer } from "drizzle-orm/pg-core";
import { pgTable } from "drizzle-orm/pg-core";

export const records = pgTable("records", {
  database: varchar("database", { length: 64 }).notNull(),
  key: varchar("key", { length: 32 }).notNull(),
  value: bytea("value").notNull(),
  contentType: text("content-type").notNull(),
  createdAt: timestamp().defaultNow().notNull(),
  updatedAt: timestamp().defaultNow().notNull(),
}, (table) => [
  primaryKey({ columns: [table.database, table.key] }),
  unique().on(table.database, table.key),
]);
