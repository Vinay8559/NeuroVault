import { pgTable, text, timestamp, uuid, varchar, jsonb, pgEnum } from "drizzle-orm/pg-core";

export const itemTypeEnum = pgEnum("item_type", ["note", "link", "insight"]);

export const items = pgTable("items", {
    id: uuid("id").primaryKey().defaultRandom(),
    title: varchar("title", { length: 255 }).notNull(),
    content: text("content").notNull(),
    type: itemTypeEnum("type").notNull().default("note"),
    sourceUrl: text("source_url"),
    summary: text("summary"),
    metadata: jsonb("metadata").$type<Record<string, any>>().default({}),
    embedding: text("embedding"), // We'll store stringified vector if not using pgvector extension directly, or use specialized type
    createdAt: timestamp("created_at").notNull().defaultNow(),
    updatedAt: timestamp("updated_at").notNull().defaultNow(),
});

export const tags = pgTable("tags", {
    id: uuid("id").primaryKey().defaultRandom(),
    name: varchar("name", { length: 100 }).unique().notNull(),
    createdAt: timestamp("created_at").notNull().defaultNow(),
});

export const itemTags = pgTable("item_tags", {
    itemId: uuid("item_id").references(() => items.id, { onDelete: "cascade" }).notNull(),
    tagId: uuid("tag_id").references(() => tags.id, { onDelete: "cascade" }).notNull(),
});
