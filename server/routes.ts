import type { Express, Request, Response } from "express";
import { createServer, type Server } from "node:http";
import { storage } from "./storage";
import { insertContactSchema, insertDepartmentSchema, insertFacultySchema, insertNewsSchema, insertEventSchema, insertApplicationSchema, registerSchema, loginSchema } from "@shared/schema";
import { insertCourseSchema, updateCourseSchema, enrollmentSchema, updateEnrollmentSchema } from "@shared/courseSchema";
import { authenticateToken, authorizeRoles, generateToken, type AuthRequest } from "./middleware/auth";
import { 
  authLimiter, 
  strictLimiter, 
  validatePasswordStrength, 
  sanitizeInput,
  checkAccountLockout,
  recordLoginAttempt 
} from "./middleware/security";

export async function registerRoutes(app: Express): Promise<Server> {
  // ============================================
  // Authentication Routes
  // ============================================
  
  // Register new user (with rate limiting)
  app.post("/api/auth/register", authLimiter, async (req: Request, res: Response) => {
    try {
      const data = registerSchema.parse(req.body);
      
      // Validate password strength
      const passwordCheck = validatePasswordStrength(data.password);
      if (!passwordCheck.valid) {
        return res.status(400).json({ error: passwordCheck.message });
      }
      
      // Sanitize inputs
      data.email = sanitizeInput(data.email.toLowerCase());
      data.username = sanitizeInput(data.username);
      data.firstName = sanitizeInput(data.firstName);
      data.lastName = sanitizeInput(data.lastName);
      
      // Check if user already exists
      const existingUser = await storage.getUserByEmail(data.email);
      if (existingUser) {
        return res.status(400).json({ error: "Email already registered" });
      }
      
      const existingUsername = await storage.getUserByUsername(data.username);
      if (existingUsername) {
        return res.status(400).json({ error: "Username already taken" });
      }
      
      // Create user
      const user = await storage.createUser(data);
      
      // Generate token
      const token = generateToken({
        id: user._id.toString(),
        email: user.email,
        role: user.role,
      });
      
      // Log security event
      console.log(`[SECURITY] New user registered: ${user.email} (${user.role})`);
      
      res.status(201).json({
        success: true,
        token,
        user: {
          id: user._id,
          username: user.username,
          email: user.email,
          role: user.role,
          firstName: user.firstName,
          lastName: user.lastName,
        },
      });
    } catch (error: any) {
      res.status(400).json({ success: false, error: error.message });
    }
  });
  
  // Login (with rate limiting and account lockout)
  app.post("/api/auth/login", authLimiter, async (req: Request, res: Response) => {
    try {
      const { email, password } = loginSchema.parse(req.body);
      
      // Sanitize email
      const sanitizedEmail = sanitizeInput(email.toLowerCase());
      
      // Check account lockout
      const lockoutCheck = checkAccountLockout(sanitizedEmail);
      if (lockoutCheck.locked) {
        console.warn(`[SECURITY] Login attempt on locked account: ${sanitizedEmail}`);
        return res.status(429).json({ error: lockoutCheck.message });
      }
      
      // Find user
      const user = await storage.getUserByEmail(sanitizedEmail);
      if (!user) {
        recordLoginAttempt(sanitizedEmail, false);
        console.warn(`[SECURITY] Failed login attempt for non-existent user: ${sanitizedEmail}`);
        return res.status(401).json({ error: "Invalid credentials" });
      }
      
      // Check password
      const isValidPassword = await user.comparePassword(password);
      if (!isValidPassword) {
        recordLoginAttempt(sanitizedEmail, false);
        console.warn(`[SECURITY] Failed login attempt for user: ${sanitizedEmail}`);
        return res.status(401).json({ error: "Invalid credentials" });
      }
      
      // Successful login - clear lockout
      recordLoginAttempt(sanitizedEmail, true);
      console.log(`[SECURITY] Successful login: ${sanitizedEmail} (${user.role})`);
      
      // Generate token
      const token = generateToken({
        id: user._id.toString(),
        email: user.email,
        role: user.role,
      });
      
      res.json({
        success: true,
        token,
        user: {
          id: user._id,
          username: user.username,
          email: user.email,
          role: user.role,
          firstName: user.firstName,
          lastName: user.lastName,
          department: user.department,
        },
      });
    } catch (error: any) {
      res.status(400).json({ success: false, error: error.message });
    }
  });
  
  // Get current user profile
  app.get("/api/auth/me", authenticateToken, async (req: AuthRequest, res: Response) => {
    try {
      const user = await storage.getUser(req.user!.id);
      if (!user) {
        return res.status(404).json({ error: "User not found" });
      }
      res.json(user);
    } catch (error: any) {
      res.status(500).json({ error: error.message });
    }
  });
  
  // ============================================
  // User Management Routes (Admin only)
  // ============================================
  
  app.get("/api/users", authenticateToken, authorizeRoles("admin"), async (req: Request, res: Response) => {
    try {
      const users = await storage.getAllUsers();
      res.json(users);
    } catch (error: any) {
      res.status(500).json({ error: error.message });
    }
  });
  
  app.get("/api/users/:id", authenticateToken, async (req: AuthRequest, res: Response) => {
    try {
      // Users can view their own profile, admins can view any profile
      if (req.user!.role !== 'admin' && req.user!.id !== req.params.id) {
        return res.status(403).json({ error: "Access denied" });
      }
      
      const user = await storage.getUser(req.params.id);
      if (!user) {
        return res.status(404).json({ error: "User not found" });
      }
      res.json(user);
    } catch (error: any) {
      res.status(500).json({ error: error.message });
    }
  });
  
  app.patch("/api/users/:id", authenticateToken, async (req: AuthRequest, res: Response) => {
    try {
      // Users can update their own profile, admins can update any profile
      if (req.user!.role !== 'admin' && req.user!.id !== req.params.id) {
        return res.status(403).json({ error: "Access denied" });
      }
      
      const user = await storage.updateUser(req.params.id, req.body);
      if (!user) {
        return res.status(404).json({ error: "User not found" });
      }
      res.json(user);
    } catch (error: any) {
      res.status(500).json({ error: error.message });
    }
  });
  
  app.delete("/api/users/:id", authenticateToken, authorizeRoles("admin"), async (req: Request, res: Response) => {
    try {
      const user = await storage.deleteUser(req.params.id);
      if (!user) {
        return res.status(404).json({ error: "User not found" });
      }
      res.json({ success: true, message: "User deleted successfully" });
    } catch (error: any) {
      res.status(500).json({ error: error.message });
    }
  });
  
  // ============================================
  // Dashboard Analytics (Admin only)
  // ============================================
  
  app.get("/api/analytics/dashboard", authenticateToken, authorizeRoles("admin", "faculty"), async (req: Request, res: Response) => {
    try {
      const [
        totalUsers,
        totalApplications,
        totalContacts,
        totalDepartments,
        totalFaculty,
        totalNews,
        totalEvents,
        pendingApplications,
        recentApplications,
        recentContacts,
      ] = await Promise.all([
        storage.getAllUsers().then(users => users.length),
        storage.getApplications().then(apps => apps.length),
        storage.getContactSubmissions().then(contacts => contacts.length),
        storage.getDepartments().then(depts => depts.length),
        storage.getFaculty().then(faculty => faculty.length),
        storage.getNews().then(news => news.length),
        storage.getEvents().then(events => events.length),
        storage.getApplications().then(apps => apps.filter((app: any) => app.status === 'pending').length),
        storage.getApplications().then(apps => apps.slice(0, 5)),
        storage.getContactSubmissions().then(contacts => contacts.slice(0, 5)),
      ]);
      
      res.json({
        overview: {
          totalUsers,
          totalApplications,
          totalContacts,
          totalDepartments,
          totalFaculty,
          totalNews,
          totalEvents,
          pendingApplications,
        },
        recentActivity: {
          applications: recentApplications,
          contacts: recentContacts,
        },
      });
    } catch (error: any) {
      res.status(500).json({ error: error.message });
    }
  });
  
  // ============================================
  // Public Routes
  // ============================================
  
  // Contact form submission
  app.post("/api/contact", async (req: Request, res: Response) => {
    try {
      const data = insertContactSchema.parse(req.body);
      const submission = await storage.createContactSubmission(data);
      res.json({ success: true, submission });
    } catch (error: any) {
      res.status(400).json({ success: false, error: error.message });
    }
  });

  // Get all contact submissions
  app.get("/api/contact", async (req: Request, res: Response) => {
    try {
      const submissions = await storage.getContactSubmissions();
      res.json(submissions);
    } catch (error: any) {
      res.status(500).json({ error: error.message });
    }
  });

  // Departments
  app.get("/api/departments", async (req: Request, res: Response) => {
    try {
      const departments = await storage.getDepartments();
      res.json(departments);
    } catch (error: any) {
      res.status(500).json({ error: error.message });
    }
  });

  app.get("/api/departments/:id", async (req: Request, res: Response) => {
    try {
      const department = await storage.getDepartment(req.params.id);
      if (!department) {
        return res.status(404).json({ error: "Department not found" });
      }
      res.json(department);
    } catch (error: any) {
      res.status(500).json({ error: error.message });
    }
  });

  app.post("/api/departments", async (req: Request, res: Response) => {
    try {
      const data = insertDepartmentSchema.parse(req.body);
      const department = await storage.createDepartment(data);
      res.json(department);
    } catch (error: any) {
      res.status(400).json({ error: error.message });
    }
  });

  // Faculty
  app.get("/api/faculty", async (req: Request, res: Response) => {
    try {
      const faculty = await storage.getFaculty();
      res.json(faculty);
    } catch (error: any) {
      res.status(500).json({ error: error.message });
    }
  });

  app.get("/api/faculty/:id", async (req: Request, res: Response) => {
    try {
      const member = await storage.getFacultyMember(req.params.id);
      if (!member) {
        return res.status(404).json({ error: "Faculty member not found" });
      }
      res.json(member);
    } catch (error: any) {
      res.status(500).json({ error: error.message });
    }
  });

  app.post("/api/faculty", async (req: Request, res: Response) => {
    try {
      const data = insertFacultySchema.parse(req.body);
      const member = await storage.createFacultyMember(data);
      res.json(member);
    } catch (error: any) {
      res.status(400).json({ error: error.message });
    }
  });

  // News
  app.get("/api/news", async (req: Request, res: Response) => {
    try {
      const news = await storage.getNews();
      res.json(news);
    } catch (error: any) {
      res.status(500).json({ error: error.message });
    }
  });

  app.get("/api/news/:id", async (req: Request, res: Response) => {
    try {
      const item = await storage.getNewsItem(req.params.id);
      if (!item) {
        return res.status(404).json({ error: "News item not found" });
      }
      res.json(item);
    } catch (error: any) {
      res.status(500).json({ error: error.message });
    }
  });

  app.post("/api/news", async (req: Request, res: Response) => {
    try {
      const data = insertNewsSchema.parse(req.body);
      const item = await storage.createNews(data);
      res.json(item);
    } catch (error: any) {
      res.status(400).json({ error: error.message });
    }
  });

  // Events
  app.get("/api/events", async (req: Request, res: Response) => {
    try {
      const events = await storage.getEvents();
      res.json(events);
    } catch (error: any) {
      res.status(500).json({ error: error.message });
    }
  });

  app.get("/api/events/:id", async (req: Request, res: Response) => {
    try {
      const event = await storage.getEvent(req.params.id);
      if (!event) {
        return res.status(404).json({ error: "Event not found" });
      }
      res.json(event);
    } catch (error: any) {
      res.status(500).json({ error: error.message });
    }
  });

  app.post("/api/events", async (req: Request, res: Response) => {
    try {
      const data = insertEventSchema.parse(req.body);
      const event = await storage.createEvent(data);
      res.json(event);
    } catch (error: any) {
      res.status(400).json({ error: error.message });
    }
  });

  // Applications
  app.get("/api/applications", async (req: Request, res: Response) => {
    try {
      const applications = await storage.getApplications();
      res.json(applications);
    } catch (error: any) {
      res.status(500).json({ error: error.message });
    }
  });

  app.get("/api/applications/:id", async (req: Request, res: Response) => {
    try {
      const application = await storage.getApplication(req.params.id);
      if (!application) {
        return res.status(404).json({ error: "Application not found" });
      }
      res.json(application);
    } catch (error: any) {
      res.status(500).json({ error: error.message });
    }
  });

  app.post("/api/applications", async (req: Request, res: Response) => {
    try {
      const data = insertApplicationSchema.parse(req.body);
      const application = await storage.createApplication(data);
      res.json({ success: true, application });
    } catch (error: any) {
      res.status(400).json({ success: false, error: error.message });
    }
  });

  app.patch("/api/applications/:id/status", async (req: Request, res: Response) => {
    try {
      const { status } = req.body;
      const application = await storage.updateApplicationStatus(req.params.id, status);
      if (!application) {
        return res.status(404).json({ error: "Application not found" });
      }
      res.json(application);
    } catch (error: any) {
      res.status(500).json({ error: error.message });
    }
  });

  // ============================================
  // Course Management Routes
  // ============================================
  
  // Get all courses (with optional filters)
  app.get("/api/courses", async (req: Request, res: Response) => {
    try {
      const filters: any = {};
      if (req.query.department) filters.department = req.query.department;
      if (req.query.semester) filters.semester = req.query.semester;
      if (req.query.year) filters.year = parseInt(req.query.year as string);
      if (req.query.status) filters.status = req.query.status;
      
      const courses = await storage.getCourses(filters);
      res.json(courses);
    } catch (error: any) {
      res.status(500).json({ error: error.message });
    }
  });
  
  // Get single course
  app.get("/api/courses/:id", async (req: Request, res: Response) => {
    try {
      const course = await storage.getCourse(req.params.id);
      if (!course) {
        return res.status(404).json({ error: "Course not found" });
      }
      res.json(course);
    } catch (error: any) {
      res.status(500).json({ error: error.message });
    }
  });
  
  // Create course (Faculty/Admin only)
  app.post("/api/courses", authenticateToken, authorizeRoles("faculty", "admin"), async (req: AuthRequest, res: Response) => {
    try {
      const data = insertCourseSchema.parse(req.body);
      const course = await storage.createCourse(data);
      res.status(201).json(course);
    } catch (error: any) {
      res.status(400).json({ error: error.message });
    }
  });
  
  // Update course (Faculty/Admin only)
  app.patch("/api/courses/:id", authenticateToken, authorizeRoles("faculty", "admin"), async (req: AuthRequest, res: Response) => {
    try {
      const data = updateCourseSchema.parse(req.body);
      const course = await storage.updateCourse(req.params.id, data);
      if (!course) {
        return res.status(404).json({ error: "Course not found" });
      }
      res.json(course);
    } catch (error: any) {
      res.status(400).json({ error: error.message });
    }
  });
  
  // Delete course (Admin only)
  app.delete("/api/courses/:id", authenticateToken, authorizeRoles("admin"), async (req: Request, res: Response) => {
    try {
      const course = await storage.deleteCourse(req.params.id);
      if (!course) {
        return res.status(404).json({ error: "Course not found" });
      }
      res.json({ success: true, message: "Course deleted successfully" });
    } catch (error: any) {
      res.status(500).json({ error: error.message });
    }
  });
  
  // Get courses by instructor
  app.get("/api/courses/instructor/:instructorId", async (req: Request, res: Response) => {
    try {
      const courses = await storage.getCoursesByInstructor(req.params.instructorId);
      res.json(courses);
    } catch (error: any) {
      res.status(500).json({ error: error.message });
    }
  });
  
  // ============================================
  // Enrollment Routes
  // ============================================
  
  // Enroll in course (Student only)
  app.post("/api/enrollments", authenticateToken, authorizeRoles("student"), async (req: AuthRequest, res: Response) => {
    try {
      const { courseId } = enrollmentSchema.parse(req.body);
      const user = await storage.getUser(req.user!.id);
      
      if (!user) {
        return res.status(404).json({ error: "User not found" });
      }
      
      // Check if already enrolled
      const existing = await storage.getEnrollment(req.user!.id, courseId);
      if (existing) {
        return res.status(400).json({ error: "Already enrolled in this course" });
      }
      
      const enrollment = await storage.enrollStudent(req.user!.id, courseId, {
        name: `${user.firstName} ${user.lastName}`,
        email: user.email
      });
      
      res.status(201).json(enrollment);
    } catch (error: any) {
      res.status(400).json({ error: error.message });
    }
  });
  
  // Get student's enrollments
  app.get("/api/enrollments/student/:studentId", authenticateToken, async (req: AuthRequest, res: Response) => {
    try {
      // Students can only view their own enrollments, faculty/admin can view any
      if (req.user!.role === 'student' && req.user!.id !== req.params.studentId) {
        return res.status(403).json({ error: "Access denied" });
      }
      
      const enrollments = await storage.getEnrollmentsByStudent(req.params.studentId);
      res.json(enrollments);
    } catch (error: any) {
      res.status(500).json({ error: error.message });
    }
  });
  
  // Get course enrollments (Faculty/Admin only)
  app.get("/api/enrollments/course/:courseId", authenticateToken, authorizeRoles("faculty", "admin"), async (req: Request, res: Response) => {
    try {
      const enrollments = await storage.getEnrollmentsByCourse(req.params.courseId);
      res.json(enrollments);
    } catch (error: any) {
      res.status(500).json({ error: error.message });
    }
  });
  
  // Update enrollment (grade, attendance) - Faculty/Admin only
  app.patch("/api/enrollments/:id", authenticateToken, authorizeRoles("faculty", "admin"), async (req: Request, res: Response) => {
    try {
      const data = updateEnrollmentSchema.parse(req.body);
      const enrollment = await storage.updateEnrollment(req.params.id, data);
      if (!enrollment) {
        return res.status(404).json({ error: "Enrollment not found" });
      }
      res.json(enrollment);
    } catch (error: any) {
      res.status(400).json({ error: error.message });
    }
  });
  
  // Drop course (Student only)
  app.delete("/api/enrollments/:id", authenticateToken, authorizeRoles("student"), async (req: Request, res: Response) => {
    try {
      const enrollment = await storage.dropCourse(req.params.id);
      res.json(enrollment);
    } catch (error: any) {
      res.status(500).json({ error: error.message });
    }
  });

  // ============================================
  // Assignment Routes
  // ============================================
  
  // Get all assignments for a course
  app.get("/api/courses/:courseId/assignments", async (req: Request, res: Response) => {
    try {
      const assignments = await storage.getAssignmentsByCourse(req.params.courseId);
      res.json(assignments);
    } catch (error: any) {
      res.status(500).json({ error: error.message });
    }
  });
  
  // Get single assignment
  app.get("/api/assignments/:id", async (req: Request, res: Response) => {
    try {
      const assignment = await storage.getAssignment(req.params.id);
      if (!assignment) {
        return res.status(404).json({ error: "Assignment not found" });
      }
      res.json(assignment);
    } catch (error: any) {
      res.status(500).json({ error: error.message });
    }
  });
  
  // Create assignment (Faculty/Admin only)
  app.post("/api/assignments", authenticateToken, authorizeRoles("faculty", "admin"), async (req: AuthRequest, res: Response) => {
    try {
      const { insertAssignmentSchema } = await import("@shared/assignmentSchema");
      const data = insertAssignmentSchema.parse(req.body);
      const assignment = await storage.createAssignment({
        ...data,
        createdBy: req.user!.id
      });
      res.status(201).json(assignment);
    } catch (error: any) {
      res.status(400).json({ error: error.message });
    }
  });
  
  // Update assignment (Faculty/Admin only)
  app.patch("/api/assignments/:id", authenticateToken, authorizeRoles("faculty", "admin"), async (req: Request, res: Response) => {
    try {
      const { updateAssignmentSchema } = await import("@shared/assignmentSchema");
      const data = updateAssignmentSchema.parse(req.body);
      const assignment = await storage.updateAssignment(req.params.id, data);
      if (!assignment) {
        return res.status(404).json({ error: "Assignment not found" });
      }
      res.json(assignment);
    } catch (error: any) {
      res.status(400).json({ error: error.message });
    }
  });
  
  // Delete assignment (Admin only)
  app.delete("/api/assignments/:id", authenticateToken, authorizeRoles("admin"), async (req: Request, res: Response) => {
    try {
      const assignment = await storage.deleteAssignment(req.params.id);
      if (!assignment) {
        return res.status(404).json({ error: "Assignment not found" });
      }
      res.json({ success: true, message: "Assignment deleted successfully" });
    } catch (error: any) {
      res.status(500).json({ error: error.message });
    }
  });

  // ============================================
  // Submission Routes
  // ============================================
  
  // Submit assignment (Student only)
  app.post("/api/submissions", authenticateToken, authorizeRoles("student"), async (req: AuthRequest, res: Response) => {
    try {
      const { insertSubmissionSchema } = await import("@shared/assignmentSchema");
      const data = insertSubmissionSchema.parse(req.body);
      const user = await storage.getUser(req.user!.id);
      
      if (!user) {
        return res.status(404).json({ error: "User not found" });
      }
      
      // Check if already submitted
      const existing = await storage.getSubmission(data.assignment, req.user!.id);
      if (existing) {
        return res.status(400).json({ error: "Assignment already submitted" });
      }
      
      const submission = await storage.createSubmission({
        ...data,
        student: req.user!.id,
        studentName: `${user.firstName} ${user.lastName}`,
        studentEmail: user.email
      });
      
      // Create notification for faculty
      const assignment = await storage.getAssignment(data.assignment);
      if (assignment) {
        await storage.createNotification({
          user: assignment.createdBy,
          type: 'assignment',
          title: 'New Assignment Submission',
          message: `${user.firstName} ${user.lastName} submitted ${assignment.title}`,
          link: `/faculty/assignments/${assignment._id}`
        });
      }
      
      res.status(201).json(submission);
    } catch (error: any) {
      res.status(400).json({ error: error.message });
    }
  });
  
  // Get submissions for an assignment (Faculty/Admin only)
  app.get("/api/assignments/:id/submissions", authenticateToken, authorizeRoles("faculty", "admin"), async (req: Request, res: Response) => {
    try {
      const submissions = await storage.getSubmissionsByAssignment(req.params.id);
      res.json(submissions);
    } catch (error: any) {
      res.status(500).json({ error: error.message });
    }
  });
  
  // Get student's submissions
  app.get("/api/students/:id/submissions", authenticateToken, async (req: AuthRequest, res: Response) => {
    try {
      // Students can only view their own submissions
      if (req.user!.role === 'student' && req.user!.id !== req.params.id) {
        return res.status(403).json({ error: "Access denied" });
      }
      
      const submissions = await storage.getSubmissionsByStudent(req.params.id);
      res.json(submissions);
    } catch (error: any) {
      res.status(500).json({ error: error.message });
    }
  });
  
  // Grade submission (Faculty/Admin only)
  app.patch("/api/submissions/:id/grade", authenticateToken, authorizeRoles("faculty", "admin"), async (req: AuthRequest, res: Response) => {
    try {
      const { gradeSubmissionSchema } = await import("@shared/assignmentSchema");
      const { grade, feedback } = gradeSubmissionSchema.parse(req.body);
      const submission = await storage.gradeSubmission(req.params.id, grade, feedback || '', req.user!.id);
      
      if (!submission) {
        return res.status(404).json({ error: "Submission not found" });
      }
      
      // Create notification for student
      await storage.createNotification({
        user: submission.student,
        type: 'grade',
        title: 'Assignment Graded',
        message: `Your submission has been graded: ${grade} points`,
        link: `/student/submissions/${submission._id}`
      });
      
      res.json(submission);
    } catch (error: any) {
      res.status(400).json({ error: error.message });
    }
  });

  // ============================================
  // Notification Routes
  // ============================================
  
  // Get user notifications
  app.get("/api/notifications", authenticateToken, async (req: AuthRequest, res: Response) => {
    try {
      const unreadOnly = req.query.unreadOnly === 'true';
      const notifications = await storage.getNotifications(req.user!.id, unreadOnly);
      res.json(notifications);
    } catch (error: any) {
      res.status(500).json({ error: error.message });
    }
  });
  
  // Get unread notification count
  app.get("/api/notifications/unread/count", authenticateToken, async (req: AuthRequest, res: Response) => {
    try {
      const count = await storage.getUnreadNotificationCount(req.user!.id);
      res.json({ count });
    } catch (error: any) {
      res.status(500).json({ error: error.message });
    }
  });
  
  // Mark notification as read
  app.patch("/api/notifications/:id/read", authenticateToken, async (req: Request, res: Response) => {
    try {
      const notification = await storage.markNotificationAsRead(req.params.id);
      if (!notification) {
        return res.status(404).json({ error: "Notification not found" });
      }
      res.json(notification);
    } catch (error: any) {
      res.status(500).json({ error: error.message });
    }
  });
  
  // Mark all notifications as read
  app.patch("/api/notifications/read-all", authenticateToken, async (req: AuthRequest, res: Response) => {
    try {
      await storage.markAllNotificationsAsRead(req.user!.id);
      res.json({ success: true, message: "All notifications marked as read" });
    } catch (error: any) {
      res.status(500).json({ error: error.message });
    }
  });
  
  // Delete notification
  app.delete("/api/notifications/:id", authenticateToken, async (req: Request, res: Response) => {
    try {
      const notification = await storage.deleteNotification(req.params.id);
      if (!notification) {
        return res.status(404).json({ error: "Notification not found" });
      }
      res.json({ success: true, message: "Notification deleted" });
    } catch (error: any) {
      res.status(500).json({ error: error.message });
    }
  });

  // ============================================
  // Digital Resources Routes
  // ============================================
  
  // Get all digital resources (public access)
  app.get("/api/digital-resources", async (req: Request, res: Response) => {
    try {
      const { category, search, featured } = req.query;
      const resources = await storage.getDigitalResources({
        category: category as string,
        search: search as string,
        featured: featured === 'true'
      });
      res.json(resources);
    } catch (error: any) {
      res.status(500).json({ error: error.message });
    }
  });

  // Get single digital resource by ID
  app.get("/api/digital-resources/:id", async (req: Request, res: Response) => {
    try {
      const resource = await storage.getDigitalResourceById(parseInt(req.params.id));
      if (!resource) {
        return res.status(404).json({ error: "Resource not found" });
      }
      res.json(resource);
    } catch (error: any) {
      res.status(500).json({ error: error.message });
    }
  });

  // Create new digital resource (admin only)
  app.post("/api/digital-resources", authenticateToken, authorizeRoles('admin'), async (req: AuthRequest, res: Response) => {
    try {
      const resource = await storage.createDigitalResource(req.body);
      res.status(201).json(resource);
    } catch (error: any) {
      res.status(500).json({ error: error.message });
    }
  });

  // Update digital resource (admin only)
  app.put("/api/digital-resources/:id", authenticateToken, authorizeRoles('admin'), async (req: AuthRequest, res: Response) => {
    try {
      const resource = await storage.updateDigitalResource(parseInt(req.params.id), req.body);
      if (!resource) {
        return res.status(404).json({ error: "Resource not found" });
      }
      res.json(resource);
    } catch (error: any) {
      res.status(500).json({ error: error.message });
    }
  });

  // Delete digital resource (admin only)
  app.delete("/api/digital-resources/:id", authenticateToken, authorizeRoles('admin'), async (req: AuthRequest, res: Response) => {
    try {
      const success = await storage.deleteDigitalResource(parseInt(req.params.id));
      if (!success) {
        return res.status(404).json({ error: "Resource not found" });
      }
      res.json({ success: true, message: "Resource deleted" });
    } catch (error: any) {
      res.status(500).json({ error: error.message });
    }
  });

  // Increment download count
  app.post("/api/digital-resources/:id/download", async (req: Request, res: Response) => {
    try {
      const resource = await storage.incrementDownloadCount(parseInt(req.params.id));
      if (!resource) {
        return res.status(404).json({ error: "Resource not found" });
      }
      res.json({ success: true, downloads: resource.downloads });
    } catch (error: any) {
      res.status(500).json({ error: error.message });
    }
  });

  // Increment view count
  app.post("/api/digital-resources/:id/view", async (req: Request, res: Response) => {
    try {
      const resource = await storage.incrementViewCount(parseInt(req.params.id));
      if (!resource) {
        return res.status(404).json({ error: "Resource not found" });
      }
      res.json({ success: true, views: resource.views });
    } catch (error: any) {
      res.status(500).json({ error: error.message });
    }
  });

  // ============================================
  // Library Management Routes
  // ============================================
  
  // Books
  app.get("/api/library/books", async (req: Request, res: Response) => {
    try {
      const { category, search, status } = req.query;
      const filters: any = {};
      
      if (category) filters.category = category;
      if (status) filters.status = status;
      if (search) {
        filters.$text = { $search: search };
      }
      
      const books = await storage.getBooks(filters);
      res.json({ books, total: books.length });
    } catch (error: any) {
      res.status(500).json({ error: error.message });
    }
  });

  app.get("/api/library/books/:id", async (req: Request, res: Response) => {
    try {
      const book = await storage.getBook(req.params.id);
      if (!book) {
        return res.status(404).json({ error: "Book not found" });
      }
      res.json(book);
    } catch (error: any) {
      res.status(500).json({ error: error.message });
    }
  });

  app.post("/api/library/books", authenticateToken, authorizeRoles('admin'), async (req: AuthRequest, res: Response) => {
    try {
      const book = await storage.createBook(req.body);
      res.status(201).json(book);
    } catch (error: any) {
      res.status(400).json({ error: error.message });
    }
  });

  app.put("/api/library/books/:id", authenticateToken, authorizeRoles('admin'), async (req: AuthRequest, res: Response) => {
    try {
      const book = await storage.updateBook(req.params.id, req.body);
      if (!book) {
        return res.status(404).json({ error: "Book not found" });
      }
      res.json(book);
    } catch (error: any) {
      res.status(400).json({ error: error.message });
    }
  });

  app.delete("/api/library/books/:id", authenticateToken, authorizeRoles('admin'), async (req: AuthRequest, res: Response) => {
    try {
      const book = await storage.deleteBook(req.params.id);
      if (!book) {
        return res.status(404).json({ error: "Book not found" });
      }
      res.json({ success: true, message: "Book deleted" });
    } catch (error: any) {
      res.status(500).json({ error: error.message });
    }
  });

  // Transactions
  app.get("/api/library/transactions", authenticateToken, authorizeRoles('admin'), async (req: AuthRequest, res: Response) => {
    try {
      const { status, userId, overdue } = req.query;
      const filters: any = {};
      
      if (status) filters.status = status;
      if (userId) filters.userId = userId;
      if (overdue === 'true') {
        filters.status = 'active';
        filters.dueDate = { $lt: new Date() };
      }
      
      const transactions = await storage.getBorrowingTransactions(filters);
      res.json({ transactions, total: transactions.length });
    } catch (error: any) {
      res.status(500).json({ error: error.message });
    }
  });

  app.post("/api/library/transactions/borrow", authenticateToken, authorizeRoles('admin'), async (req: AuthRequest, res: Response) => {
    try {
      const transaction = await storage.createBorrowingTransaction(req.body);
      res.status(201).json(transaction);
    } catch (error: any) {
      res.status(400).json({ error: error.message });
    }
  });

  app.put("/api/library/transactions/:id/return", authenticateToken, authorizeRoles('admin'), async (req: AuthRequest, res: Response) => {
    try {
      const updates = {
        ...req.body,
        returnDate: new Date(),
        status: 'returned'
      };
      const transaction = await storage.updateBorrowingTransaction(req.params.id, updates);
      if (!transaction) {
        return res.status(404).json({ error: "Transaction not found" });
      }
      res.json(transaction);
    } catch (error: any) {
      res.status(400).json({ error: error.message });
    }
  });

  app.get("/api/library/transactions/overdue", authenticateToken, authorizeRoles('admin'), async (req: AuthRequest, res: Response) => {
    try {
      const filters = {
        status: 'active',
        dueDate: { $lt: new Date() }
      };
      const transactions = await storage.getBorrowingTransactions(filters);
      res.json({ transactions, total: transactions.length });
    } catch (error: any) {
      res.status(500).json({ error: error.message });
    }
  });

  // Library Users
  app.get("/api/library/users", authenticateToken, authorizeRoles('admin'), async (req: AuthRequest, res: Response) => {
    try {
      const { membershipType, accountStatus, search } = req.query;
      const filters: any = {};
      
      if (membershipType) filters.membershipType = membershipType;
      if (accountStatus) filters.accountStatus = accountStatus;
      
      const users = await storage.getLibraryUsers(filters);
      res.json({ users, total: users.length });
    } catch (error: any) {
      res.status(500).json({ error: error.message });
    }
  });

  app.get("/api/library/users/:id", authenticateToken, async (req: AuthRequest, res: Response) => {
    try {
      const user = await storage.getLibraryUser(req.params.id);
      if (!user) {
        return res.status(404).json({ error: "User profile not found" });
      }
      res.json(user);
    } catch (error: any) {
      res.status(500).json({ error: error.message });
    }
  });

  app.put("/api/library/users/:id", authenticateToken, authorizeRoles('admin'), async (req: AuthRequest, res: Response) => {
    try {
      const user = await storage.updateLibraryUser(req.params.id, req.body);
      if (!user) {
        return res.status(404).json({ error: "User profile not found" });
      }
      res.json(user);
    } catch (error: any) {
      res.status(400).json({ error: error.message });
    }
  });

  app.post("/api/library/users/:id/suspend", authenticateToken, authorizeRoles('admin'), async (req: AuthRequest, res: Response) => {
    try {
      const user = await storage.updateLibraryUser(req.params.id, { accountStatus: 'suspended' });
      if (!user) {
        return res.status(404).json({ error: "User profile not found" });
      }
      res.json({ success: true, message: "User suspended" });
    } catch (error: any) {
      res.status(500).json({ error: error.message });
    }
  });

  app.post("/api/library/users/:id/activate", authenticateToken, authorizeRoles('admin'), async (req: AuthRequest, res: Response) => {
    try {
      const user = await storage.updateLibraryUser(req.params.id, { accountStatus: 'active' });
      if (!user) {
        return res.status(404).json({ error: "User profile not found" });
      }
      res.json({ success: true, message: "User activated" });
    } catch (error: any) {
      res.status(500).json({ error: error.message });
    }
  });

  // Digital Resources (Library-specific)
  app.get("/api/library/digital-resources", async (req: Request, res: Response) => {
    try {
      const { type, category, accessType, featured, search } = req.query;
      const filters: any = {};
      
      if (type) filters.type = type;
      if (category) filters.category = category;
      if (accessType) filters.accessType = accessType;
      if (featured === 'true') filters.featured = true;
      if (search) {
        filters.$text = { $search: search };
      }
      
      const resources = await storage.getLibraryDigitalResources(filters);
      res.json({ resources, total: resources.length });
    } catch (error: any) {
      res.status(500).json({ error: error.message });
    }
  });

  app.post("/api/library/digital-resources", authenticateToken, authorizeRoles('admin'), async (req: AuthRequest, res: Response) => {
    try {
      const resource = await storage.createLibraryDigitalResource(req.body);
      res.status(201).json(resource);
    } catch (error: any) {
      res.status(400).json({ error: error.message });
    }
  });

  // Reports
  app.get("/api/library/reports/summary", authenticateToken, authorizeRoles('admin'), async (req: AuthRequest, res: Response) => {
    try {
      const [
        totalBooks,
        availableBooks,
        borrowedBooks,
        totalUsers,
        activeLoans,
        overdueLoans,
        digitalResources
      ] = await Promise.all([
        storage.getBooks().then(books => books.length),
        storage.getBooks({ status: 'available' }).then(books => books.length),
        storage.getBorrowingTransactions({ status: 'active' }).then(transactions => transactions.length),
        storage.getLibraryUsers({ accountStatus: 'active' }).then(users => users.length),
        storage.getBorrowingTransactions({ status: 'active' }).then(transactions => transactions.length),
        storage.getBorrowingTransactions({ 
          status: 'active', 
          dueDate: { $lt: new Date() } 
        }).then(transactions => transactions.length),
        storage.getLibraryDigitalResources().then(resources => resources.length)
      ]);
      
      res.json({
        totalBooks,
        availableBooks,
        borrowedBooks,
        totalUsers,
        activeLoans,
        overdueLoans,
        digitalResources
      });
    } catch (error: any) {
      res.status(500).json({ error: error.message });
    }
  });

  app.get("/api/library/reports/circulation", authenticateToken, authorizeRoles('admin'), async (req: AuthRequest, res: Response) => {
    try {
      const transactions = await storage.getBorrowingTransactions();
      // TODO: Process transactions into circulation report format
      res.json({ report: transactions });
    } catch (error: any) {
      res.status(500).json({ error: error.message });
    }
  });

  // ============================================
  // News, Events & Management Routes
  // ============================================
  
  // Public routes
  const publicNewsRoutes = await import('./routes/public/news');
  const publicEventsRoutes = await import('./routes/public/events');
  const publicManagementRoutes = await import('./routes/public/management');
  
  app.use('/api/news', publicNewsRoutes.default);
  app.use('/api/events', publicEventsRoutes.default);
  app.use('/api/management', publicManagementRoutes.default);
  
  // Admin routes
  const adminNewsRoutes = await import('./routes/admin/news');
  const adminEventsRoutes = await import('./routes/admin/events');
  const adminManagementRoutes = await import('./routes/admin/management');
  const adminLibraryRoutes = await import('./routes/admin/library');
  const adminAuditRoutes = await import('./routes/admin/audit');
  const adminUploadsRoutes = await import('./routes/admin/uploads');
  
  app.use('/api/admin/news', adminNewsRoutes.default);
  app.use('/api/admin/events', adminEventsRoutes.default);
  app.use('/api/admin/management', adminManagementRoutes.default);
  app.use('/api/admin/library', adminLibraryRoutes.default);
  app.use('/api/admin/audit', adminAuditRoutes.default);
  app.use('/api/admin/uploads', adminUploadsRoutes.default);

  const httpServer = createServer(app);

  return httpServer;
}
