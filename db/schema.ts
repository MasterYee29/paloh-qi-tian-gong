import { sqliteTable, text, integer } from "drizzle-orm/sqlite-core";
export const orders = sqliteTable("pickup_orders", {
  reference: text("reference").primaryKey(),
  created: integer("created").notNull(),
  buyer: text("buyer").notNull(),
  phone: text("phone").notNull(),
  items: text("items").notNull(),
  totalRM: integer("total_rm").notNull(),
  status: text("status").notNull(),
});
