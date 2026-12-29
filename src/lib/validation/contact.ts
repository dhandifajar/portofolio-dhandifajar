import { z } from "zod";

export const CONTACT_TOPICS = [
  "fulltime",
  "project",
  "consulting",
  "general",
] as const;

export const contactMessageSchema = z.object({
  name: z
    .string()
    .trim()
    .min(2, "Name must be at least 2 characters.")
    .max(120, "Name is too long."),
  email: z
    .string()
    .trim()
    .email("Please enter a valid email address.")
    .max(200, "Email is too long."),
  company: z
    .string()
    .trim()
    .max(120, "Company / role is too long.")
    .optional()
    .default(""),
  topic: z.enum(CONTACT_TOPICS).default("fulltime"),
  message: z
    .string()
    .trim()
    .min(10, "Message must be at least 10 characters.")
    .max(2000, "Message must be under 2000 characters."),
  locale: z.enum(["en", "id"]).default("en"),
  // Honeypot trap for bots (must stay empty)
  website: z.string().max(200).optional().default(""),
});

export type ContactMessageInput = z.infer<typeof contactMessageSchema>;
