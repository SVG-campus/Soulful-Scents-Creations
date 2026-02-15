import { sql } from "drizzle-orm";
import { pgTable, text, varchar, timestamp } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";

export const contactInquiries = pgTable("contact_inquiries", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  name: text("name").notNull(),
  email: text("email"),
  phone: text("phone"),
  whatsapp: text("whatsapp"),
  preferredContact: text("preferred_contact").notNull(),
  message: text("message").notNull(),
  createdAt: timestamp("created_at").defaultNow(),
});

export const insertContactInquirySchema = createInsertSchema(contactInquiries).omit({
  id: true,
  createdAt: true,
}).extend({
  name: z.string().min(2, "El nombre es requerido"),
  message: z.string().min(10, "El mensaje debe tener al menos 10 caracteres"),
  preferredContact: z.enum(["email", "phone", "whatsapp"]),
  email: z.string().email("Email invalido").optional().or(z.literal("")),
  phone: z.string().optional().or(z.literal("")),
  whatsapp: z.string().optional().or(z.literal("")),
}).refine((data) => {
  if (data.preferredContact === "email") return !!data.email && data.email.length > 0;
  if (data.preferredContact === "phone") return !!data.phone && data.phone.length > 0;
  if (data.preferredContact === "whatsapp") return !!data.whatsapp && data.whatsapp.length > 0;
  return true;
}, {
  message: "Por favor proporciona tu informacion de contacto",
  path: ["preferredContact"],
});

export type InsertContactInquiry = z.infer<typeof insertContactInquirySchema>;
export type ContactInquiry = typeof contactInquiries.$inferSelect;

export const users = pgTable("users", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  username: text("username").notNull().unique(),
  password: text("password").notNull(),
});

export const insertUserSchema = createInsertSchema(users).pick({
  username: true,
  password: true,
});

export type InsertUser = z.infer<typeof insertUserSchema>;
export type User = typeof users.$inferSelect;