import { z } from "zod";

// Course schemas
export const insertCourseSchema = z.object({
  code: z.string().min(1, "Course code is required"),
  name: z.string().min(1, "Course name is required"),
  description: z.string().min(10, "Description must be at least 10 characters"),
  department: z.string().min(1, "Department is required"),
  credits: z.number().int().min(1).max(6),
  semester: z.enum(["Fall", "Spring", "Summer"]),
  year: z.number().int().min(2024),
  instructor: z.string().min(1, "Instructor is required"),
  instructorName: z.string().min(1, "Instructor name is required"),
  schedule: z.array(z.object({
    day: z.string().min(1),
    startTime: z.string().min(1),
    endTime: z.string().min(1),
    room: z.string().min(1)
  })),
  capacity: z.number().int().min(1).default(30),
  prerequisites: z.array(z.string()).optional().default([]),
  syllabus: z.string().optional(),
  status: z.enum(["active", "inactive", "completed"]).default("active"),
});

export const updateCourseSchema = insertCourseSchema.partial();

// Enrollment schemas
export const enrollmentSchema = z.object({
  courseId: z.string().min(1, "Course ID is required"),
});

export const updateEnrollmentSchema = z.object({
  status: z.enum(["enrolled", "dropped", "completed"]).optional(),
  grade: z.string().optional(),
  attendance: z.number().min(0).max(100).optional(),
});

export type InsertCourse = z.infer<typeof insertCourseSchema>;
export type UpdateCourse = z.infer<typeof updateCourseSchema>;
export type EnrollmentRequest = z.infer<typeof enrollmentSchema>;
export type UpdateEnrollment = z.infer<typeof updateEnrollmentSchema>;

// Full entity types
export interface Course extends InsertCourse {
  id: string;
  enrolled: number;
  createdAt: Date;
  updatedAt: Date;
}

export interface Enrollment {
  id: string;
  student: string;
  studentName: string;
  studentEmail: string;
  course: string;
  courseCode: string;
  courseName: string;
  semester: string;
  year: number;
  status: "enrolled" | "dropped" | "completed";
  grade?: string;
  attendance: number;
  enrolledAt: Date;
  completedAt?: Date;
}
