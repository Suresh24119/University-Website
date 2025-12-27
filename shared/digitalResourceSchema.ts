import { z } from "zod";

export const digitalResourceSchema = z.object({
  title: z.string().min(1, "Title is required"),
  description: z.string().min(1, "Description is required"),
  category: z.enum(["ebook", "ejournal", "database", "course", "video", "archive"]),
  author: z.string().optional(),
  publisher: z.string().optional(),
  publicationYear: z.number().optional(),
  fileUrl: z.string().url("Must be a valid URL").optional(),
  fileSize: z.string().optional(),
  format: z.string().optional(),
  coverImage: z.string().url().optional(),
  tags: z.array(z.string()).default([]),
  accessLevel: z.enum(["public", "student", "faculty", "admin"]).default("student"),
  downloads: z.number().default(0),
  views: z.number().default(0),
  featured: z.boolean().default(false),
});

export type DigitalResource = z.infer<typeof digitalResourceSchema> & {
  id: number;
  createdAt: Date;
  updatedAt: Date;
};

export const insertDigitalResourceSchema = digitalResourceSchema;
export type InsertDigitalResource = z.infer<typeof insertDigitalResourceSchema>;
