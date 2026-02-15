import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { insertContactInquirySchema } from "@shared/schema";
import nodemailer from "nodemailer";
import { fromError } from "zod-validation-error";

export async function registerRoutes(
  httpServer: Server,
  app: Express
): Promise<Server> {
  app.post("/api/contact", async (req, res) => {
    try {
      const parsed = insertContactInquirySchema.safeParse(req.body);
      if (!parsed.success) {
        const validationError = fromError(parsed.error);
        return res.status(400).json({ message: validationError.toString() });
      }

      const inquiry = await storage.createContactInquiry(parsed.data);

      try {
        const transporter = nodemailer.createTransport({
          service: "gmail",
          auth: {
            user: process.env.EMAIL_USER,
            pass: process.env.EMAIL_PASS,
          },
        });

        const contactMethod = parsed.data.preferredContact === "whatsapp"
          ? `WhatsApp: ${parsed.data.whatsapp}`
          : parsed.data.preferredContact === "phone"
          ? `Telefono: ${parsed.data.phone}`
          : `Email: ${parsed.data.email}`;

        await transporter.sendMail({
          from: process.env.EMAIL_USER,
          to: "bere@aromasforthesoul.com",
          subject: `Nueva consulta de ${parsed.data.name} - Aromas for the Soul`,
          html: `
            <div style="font-family: Georgia, serif; max-width: 600px; margin: 0 auto; padding: 20px;">
              <h1 style="color: #8B5E3C; border-bottom: 2px solid #D4A574; padding-bottom: 10px;">
                Nueva Consulta - Aromas for the Soul
              </h1>
              <div style="padding: 20px 0;">
                <p><strong>Nombre:</strong> ${parsed.data.name}</p>
                <p><strong>Metodo de contacto preferido:</strong> ${parsed.data.preferredContact}</p>
                <p><strong>Datos de contacto:</strong> ${contactMethod}</p>
                <hr style="border: 1px solid #eee; margin: 15px 0;" />
                <p><strong>Mensaje:</strong></p>
                <p style="background: #f9f5f0; padding: 15px; border-radius: 8px; line-height: 1.6;">
                  ${parsed.data.message}
                </p>
              </div>
              <p style="color: #999; font-size: 12px; margin-top: 20px;">
                Este mensaje fue enviado desde el formulario de contacto de aromasforthesoul.com
              </p>
            </div>
          `,
        });
      } catch (emailError) {
        console.error("Email sending failed:", emailError);
      }

      res.json({ success: true, id: inquiry.id });
    } catch (error) {
      console.error("Contact form error:", error);
      res.status(500).json({ message: "Error al procesar tu solicitud" });
    }
  });

  return httpServer;
}