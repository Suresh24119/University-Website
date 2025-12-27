import { z } from "zod";

export const insertNotificationSchema = z.object({
  user: z.string().min(1, "User is required"),
  type: z.enum(['enrollment', 'grade', 'assignment', 'announcement', 'system']),
  title: z.string().min(1, "Title is required"),
  message: z.string().min(1, "Message is required"),
  link: z.string().optional(),
});

export type InsertNotification = z.infer<typeof insertNotificationSchema>;
