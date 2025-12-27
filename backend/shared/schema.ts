import { z } from "zod";

// User schemas
export const insertUserSchema = z.object({
  username: z.string().min(1),
  password: z.string().min(6),
});

export type InsertUser = z.infer<typeof insertUserSchema>;

// Contact submission schemas
export const insertContactSchema = z.object({
  name: z.string().min(1, "Name is required"),
  email: z.string().email("Invalid email address"),
  phone: z.string().min(1, "Phone number is required"),
  subject: z.string().min(1, "Subject is required"),
  message: z.string().min(10, "Message must be at least 10 characters"),
});

export type InsertContact = z.infer<typeof insertContactSchema>;

// Department schemas
export const insertDepartmentSchema = z.object({
  name: z.string().min(1),
  description: z.string().min(1),
  coursesCount: z.number().int().positive(),
  icon: z.string().min(1),
});

export type InsertDepartment = z.infer<typeof insertDepartmentSchema>;

// Faculty schemas
export const insertFacultySchema = z.object({
  name: z.string().min(1),
  designation: z.string().min(1),
  department: z.string().min(1),
  qualification: z.string().min(1),
  email: z.string().email(),
  image: z.string().optional().nullable(),
});

export type InsertFaculty = z.infer<typeof insertFacultySchema>;

// News schemas
export const insertNewsSchema = z.object({
  title: z.string().min(1),
  excerpt: z.string().min(1),
  content: z.string().min(1),
  category: z.string().min(1),
  image: z.string().optional().nullable(),
});

export type InsertNews = z.infer<typeof insertNewsSchema>;

// Event schemas
export const insertEventSchema = z.object({
  title: z.string().min(1),
  date: z.string().min(1),
  time: z.string().min(1),
  location: z.string().min(1),
  category: z.string().min(1),
  image: z.string().optional().nullable(),
});

export type InsertEvent = z.infer<typeof insertEventSchema>;

// Application schemas
export const insertApplicationSchema = z.object({
  firstName: z.string().min(1),
  lastName: z.string().min(1),
  email: z.string().email(),
  phone: z.string().min(1),
  dateOfBirth: z.string().min(1),
  gender: z.string().min(1),
  nationality: z.string().min(1),
  programType: z.string().min(1),
  programName: z.string().min(1),
  startTerm: z.string().min(1),
  highSchool: z.string().min(1),
  graduationYear: z.string().min(1),
  gpa: z.string().min(1),
  hasUndergrad: z.string().min(1),
  undergradInstitution: z.string().optional(),
  undergradDegree: z.string().optional(),
  undergradGPA: z.string().optional(),
  statementOfPurpose: z.string().min(1),
  achievements: z.string().optional(),
});

export type InsertApplication = z.infer<typeof insertApplicationSchema>;

// Full entity types (with id and timestamps)
export interface User extends InsertUser {
  id: string;
}

export interface ContactSubmission extends InsertContact {
  id: string;
  createdAt: Date;
}

export interface Department extends InsertDepartment {
  id: string;
}

export interface Faculty extends InsertFaculty {
  id: string;
}

export interface News extends InsertNews {
  id: string;
  publishedAt: Date;
}

export interface Event extends InsertEvent {
  id: string;
  createdAt: Date;
}

export interface ApplicationSubmission extends InsertApplication {
  id: string;
  status: string;
  createdAt: Date;
}
