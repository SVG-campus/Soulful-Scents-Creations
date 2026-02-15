import { type ContactInquiry, type InsertContactInquiry, contactInquiries } from "@shared/schema";
import { db } from "./db";

export interface IStorage {
  createContactInquiry(inquiry: InsertContactInquiry): Promise<ContactInquiry>;
}

export class DatabaseStorage implements IStorage {
  async createContactInquiry(inquiry: InsertContactInquiry): Promise<ContactInquiry> {
    const [result] = await db.insert(contactInquiries).values(inquiry).returning();
    return result;
  }
}

export const storage = new DatabaseStorage();