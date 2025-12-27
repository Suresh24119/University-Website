import { z } from "zod";

// Book schemas
export const insertBookSchema = z.object({
  isbn: z.string().min(10, "ISBN must be at least 10 characters").max(17, "ISBN must not exceed 17 characters"),
  title: z.string().min(1, "Title is required"),
  author: z.string().min(1, "Author is required"),
  publisher: z.string().min(1, "Publisher is required"),
  publishedYear: z.number().int().min(1000).max(new Date().getFullYear()),
  category: z.string().min(1, "Category is required"),
  subcategory: z.string().optional(),
  language: z.string().min(1, "Language is required").default("English"),
  pages: z.number().int().positive("Pages must be a positive number"),
  edition: z.string().optional(),
  description: z.string().optional(),
  location: z.object({
    section: z.string().min(1, "Section is required"),
    shelf: z.string().min(1, "Shelf is required"),
    position: z.string().min(1, "Position is required"),
  }),
  condition: z.enum(["excellent", "good", "fair", "poor"]).default("good"),
  acquisitionDate: z.date().default(() => new Date()),
  price: z.number().positive().optional(),
  copies: z.object({
    total: z.number().int().positive("Total copies must be positive"),
    available: z.number().int().min(0),
    borrowed: z.number().int().min(0).default(0),
    reserved: z.number().int().min(0).default(0),
  }),
  tags: z.array(z.string()).default([]),
});

export const updateBookSchema = insertBookSchema.partial();

// Borrowing Transaction schemas
export const insertBorrowingTransactionSchema = z.object({
  bookId: z.string().min(1, "Book ID is required"),
  userId: z.string().min(1, "User ID is required"),
  userType: z.enum(["student", "faculty", "staff"]),
  borrowDate: z.date().default(() => new Date()),
  dueDate: z.date(),
  renewalCount: z.number().int().min(0).default(0),
  maxRenewals: z.number().int().min(0).default(2),
  notes: z.string().optional(),
  issuedBy: z.string().min(1, "Issued by is required"),
});

export const returnBookSchema = z.object({
  transactionId: z.string().min(1, "Transaction ID is required"),
  returnedTo: z.string().min(1, "Returned to is required"),
  condition: z.enum(["excellent", "good", "fair", "poor"]).optional(),
  notes: z.string().optional(),
});

export const renewBookSchema = z.object({
  transactionId: z.string().min(1, "Transaction ID is required"),
  renewedBy: z.string().min(1, "Renewed by is required"),
});

// Library User Profile schemas
export const insertLibraryUserProfileSchema = z.object({
  userId: z.string().min(1, "User ID is required"),
  membershipType: z.enum(["student", "faculty", "staff", "alumni"]),
  membershipNumber: z.string().min(1, "Membership number is required"),
  borrowingLimits: z.object({
    maxBooks: z.number().int().positive("Max books must be positive"),
    maxRenewals: z.number().int().min(0).default(2),
    loanPeriodDays: z.number().int().positive("Loan period must be positive"),
  }),
  preferences: z.object({
    notifications: z.boolean().default(true),
    reminderDays: z.number().int().min(1).max(7).default(3),
  }).default({}),
});

export const updateLibraryUserProfileSchema = insertLibraryUserProfileSchema.partial();

export const suspendUserSchema = z.object({
  userId: z.string().min(1, "User ID is required"),
  reason: z.string().min(1, "Suspension reason is required"),
  endDate: z.date().optional(),
});

// Digital Resource schemas
export const insertDigitalResourceSchema = z.object({
  title: z.string().min(1, "Title is required"),
  type: z.enum(["ebook", "journal", "database", "video", "audio", "course"]),
  category: z.string().min(1, "Category is required"),
  description: z.string().min(1, "Description is required"),
  url: z.string().url("Invalid URL"),
  accessType: z.enum(["free", "licensed", "subscription"]),
  licenseInfo: z.object({
    provider: z.string().min(1, "Provider is required"),
    expiryDate: z.date().optional(),
    maxUsers: z.number().int().positive().optional(),
    currentUsers: z.number().int().min(0).default(0),
  }).optional(),
  accessPermissions: z.array(z.enum(["student", "faculty", "staff", "admin"])).default(["student", "faculty", "staff"]),
  featured: z.boolean().default(false),
  tags: z.array(z.string()).default([]),
});

export const updateDigitalResourceSchema = insertDigitalResourceSchema.partial();

// Search and filter schemas
export const bookSearchSchema = z.object({
  query: z.string().optional(),
  category: z.string().optional(),
  author: z.string().optional(),
  isbn: z.string().optional(),
  status: z.enum(["available", "borrowed", "reserved", "maintenance", "lost"]).optional(),
  condition: z.enum(["excellent", "good", "fair", "poor"]).optional(),
  page: z.number().int().positive().default(1),
  limit: z.number().int().positive().max(100).default(20),
  sortBy: z.enum(["title", "author", "publishedYear", "acquisitionDate"]).default("title"),
  sortOrder: z.enum(["asc", "desc"]).default("asc"),
});

export const transactionSearchSchema = z.object({
  userId: z.string().optional(),
  bookId: z.string().optional(),
  status: z.enum(["active", "returned", "overdue", "lost"]).optional(),
  startDate: z.date().optional(),
  endDate: z.date().optional(),
  page: z.number().int().positive().default(1),
  limit: z.number().int().positive().max(100).default(20),
});

// Report schemas
export const reportDateRangeSchema = z.object({
  startDate: z.date(),
  endDate: z.date(),
  format: z.enum(["json", "csv", "pdf", "excel"]).default("json"),
});

// Type exports
export type InsertBook = z.infer<typeof insertBookSchema>;
export type UpdateBook = z.infer<typeof updateBookSchema>;
export type InsertBorrowingTransaction = z.infer<typeof insertBorrowingTransactionSchema>;
export type ReturnBook = z.infer<typeof returnBookSchema>;
export type RenewBook = z.infer<typeof renewBookSchema>;
export type InsertLibraryUserProfile = z.infer<typeof insertLibraryUserProfileSchema>;
export type UpdateLibraryUserProfile = z.infer<typeof updateLibraryUserProfileSchema>;
export type SuspendUser = z.infer<typeof suspendUserSchema>;
export type InsertDigitalResource = z.infer<typeof insertDigitalResourceSchema>;
export type UpdateDigitalResource = z.infer<typeof updateDigitalResourceSchema>;
export type BookSearch = z.infer<typeof bookSearchSchema>;
export type TransactionSearch = z.infer<typeof transactionSearchSchema>;
export type ReportDateRange = z.infer<typeof reportDateRangeSchema>;

// Full entity interfaces (with id and timestamps)
export interface Book extends Omit<InsertBook, 'acquisitionDate'> {
  id: string;
  status: "available" | "borrowed" | "reserved" | "maintenance" | "lost";
  acquisitionDate: Date;
  createdAt: Date;
  updatedAt: Date;
}

export interface BorrowingTransaction extends Omit<InsertBorrowingTransaction, 'borrowDate' | 'dueDate'> {
  id: string;
  borrowDate: Date;
  dueDate: Date;
  returnDate?: Date;
  status: "active" | "returned" | "overdue" | "lost";
  fineAmount: number;
  finePaid: boolean;
  returnedTo?: string;
  createdAt: Date;
  updatedAt: Date;
}

export interface LibraryUserProfile extends InsertLibraryUserProfile {
  id: string;
  currentBorrowings: number;
  totalFines: number;
  accountStatus: "active" | "suspended" | "blocked";
  suspensionReason?: string;
  suspensionEndDate?: Date;
  joinDate: Date;
  lastActivity: Date;
}

export interface DigitalResource extends InsertDigitalResource {
  id: string;
  downloadCount: number;
  viewCount: number;
  createdAt: Date;
  updatedAt: Date;
}