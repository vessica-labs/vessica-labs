import { integer, sqliteTable, text } from "drizzle-orm/sqlite-core";

// One aggregate row only. Visitor markers and any identifying browser data are
// intentionally not persisted.
export const homepageVisitorCounter = sqliteTable("homepage_visitor_counter", {
  id: text("id").primaryKey(),
  count: integer("count").notNull(),
});
