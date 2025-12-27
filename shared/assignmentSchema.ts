import { z } from "zod";

export const insertAssignmentSchema = z.object({
  course: z.string().min(1, "Course is required"),
  courseCode: z.string().min(1, "Course code is required"),
  courseName: z.string().min(1, "Course name is required"),
  title: z.string().min(3, "Title must be at least 3 characters"),
  description: z.string().min(10, "Description must be at least 10 characters"),
  dueDate: z.string().min(1, "Due date is required"),
  totalPoints: z.number().min(1).max(1000).default(100),
  attachments: z.array(z.string()).optional().default([]),
  status: z.enum(['draft', 'published', 'closed']).default('draft'),
});

export const updateAssignmentSchema = insertAssignmentSchema.partial();

export const insertSubmissionSchema = z.object({
  assignment: z.string().min(1, "Assignment is required"),
  content: z.string().min(10, "Submission content must be at least 10 characters"),
  attachments: z.array(z.string()).optional().default([]),
});

export const gradeSubmissionSchema = z.object({
  grade: z.number().min(0).max(1000),
  feedback: z.string().optional(),
});

export type InsertAssignment = z.infer<typeof insertAssignmentSchema>;
export type UpdateAssignment = z.infer<typeof updateAssignmentSchema>;
export type InsertSubmission = z.infer<typeof insertSubmissionSchema>;
export type GradeSubmission = z.infer<typeof gradeSubmissionSchema>;
