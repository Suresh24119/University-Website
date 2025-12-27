import User from './models/User';
import ContactSubmission from './models/ContactSubmission';
import Department from './models/Department';
import Faculty from './models/Faculty';
import News from './models/News';
import Event from './models/Event';
import Application from './models/Application';
import Course from './models/Course';
import Enrollment from './models/Enrollment';
import Assignment from './models/Assignment';
import Submission from './models/Submission';
import Notification from './models/Notification';
import Book from './models/Book';
import BorrowingTransaction from './models/BorrowingTransaction';
import LibraryUserProfile from './models/LibraryUserProfile';
import LibraryDigitalResource from './models/LibraryDigitalResource';
import ManagementProfile from './models/ManagementProfile';
import EventRsvp from './models/EventRsvp';

export interface InsertUser {
  username: string;
  email: string;
  password: string;
  role: 'student' | 'faculty' | 'admin';
  firstName: string;
  lastName: string;
  phone?: string;
  department?: string;
}

export interface InsertContact {
  name: string;
  email: string;
  phone: string;
  subject: string;
  message: string;
}

export interface InsertDepartment {
  name: string;
  description: string;
  coursesCount: number;
  icon: string;
}

export interface InsertFaculty {
  name: string;
  designation: string;
  department: string;
  qualification: string;
  email: string;
  image?: string | null;
}

export interface InsertNews {
  title: string;
  excerpt: string;
  content: string;
  category: string;
  image?: string | null;
}

export interface InsertEvent {
  title: string;
  date: string;
  time: string;
  location: string;
  category: string;
  image?: string | null;
}

export interface InsertApplication {
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  dateOfBirth: string;
  gender: string;
  nationality: string;
  programType: string;
  programName: string;
  startTerm: string;
  highSchool: string;
  graduationYear: string;
  gpa: string;
  hasUndergrad: string;
  undergradInstitution?: string;
  undergradDegree?: string;
  undergradGPA?: string;
  statementOfPurpose: string;
  achievements?: string;
}

export interface IStorage {
  getUser(id: string): Promise<any>;
  getUserByUsername(username: string): Promise<any>;
  getUserByEmail(email: string): Promise<any>;
  createUser(user: InsertUser): Promise<any>;
  getAllUsers(): Promise<any[]>;
  updateUser(id: string, updates: Partial<InsertUser>): Promise<any>;
  deleteUser(id: string): Promise<any>;
  
  createContactSubmission(contact: InsertContact): Promise<any>;
  getContactSubmissions(): Promise<any[]>;
  
  getDepartments(): Promise<any[]>;
  getDepartment(id: string): Promise<any>;
  createDepartment(department: InsertDepartment): Promise<any>;
  
  getFaculty(): Promise<any[]>;
  getFacultyMember(id: string): Promise<any>;
  createFacultyMember(faculty: InsertFaculty): Promise<any>;
  
  getNews(): Promise<any[]>;
  getNewsItem(id: string): Promise<any>;
  createNews(news: InsertNews): Promise<any>;
  
  getEvents(): Promise<any[]>;
  getEvent(id: string): Promise<any>;
  createEvent(event: InsertEvent): Promise<any>;
  
  getApplications(): Promise<any[]>;
  getApplication(id: string): Promise<any>;
  createApplication(application: InsertApplication): Promise<any>;
  updateApplicationStatus(id: string, status: string): Promise<any>;
  
  // Course methods
  getCourses(filters?: any): Promise<any[]>;
  getCourse(id: string): Promise<any>;
  createCourse(course: any): Promise<any>;
  updateCourse(id: string, updates: any): Promise<any>;
  deleteCourse(id: string): Promise<any>;
  getCoursesByInstructor(instructorId: string): Promise<any[]>;
  
  // Enrollment methods
  enrollStudent(studentId: string, courseId: string, studentData: any): Promise<any>;
  dropCourse(enrollmentId: string): Promise<any>;
  getEnrollmentsByStudent(studentId: string): Promise<any[]>;
  getEnrollmentsByCourse(courseId: string): Promise<any[]>;
  updateEnrollment(enrollmentId: string, updates: any): Promise<any>;
  getEnrollment(studentId: string, courseId: string): Promise<any>;
  
  // Library methods
  getBooks(filters?: any): Promise<any[]>;
  getBook(id: string): Promise<any>;
  createBook(book: any): Promise<any>;
  updateBook(id: string, updates: any): Promise<any>;
  deleteBook(id: string): Promise<any>;
  
  getBorrowingTransactions(filters?: any): Promise<any[]>;
  getBorrowingTransaction(id: string): Promise<any>;
  createBorrowingTransaction(transaction: any): Promise<any>;
  updateBorrowingTransaction(id: string, updates: any): Promise<any>;
  
  getLibraryUsers(filters?: any): Promise<any[]>;
  getLibraryUser(id: string): Promise<any>;
  createLibraryUser(user: any): Promise<any>;
  updateLibraryUser(id: string, updates: any): Promise<any>;
  
  getLibraryDigitalResources(filters?: any): Promise<any[]>;
  getLibraryDigitalResource(id: string): Promise<any>;
  createLibraryDigitalResource(resource: any): Promise<any>;
  updateLibraryDigitalResource(id: string, updates: any): Promise<any>;
  deleteLibraryDigitalResource(id: string): Promise<any>;
}

export class MongoStorage implements IStorage {
  async getUser(id: string) {
    return await User.findById(id).select('-password');
  }

  async getUserByUsername(username: string) {
    return await User.findOne({ username });
  }

  async getUserByEmail(email: string) {
    return await User.findOne({ email });
  }

  async createUser(user: InsertUser) {
    const newUser = new User(user);
    return await newUser.save();
  }

  async getAllUsers() {
    return await User.find().select('-password').sort({ createdAt: -1 });
  }

  async updateUser(id: string, updates: Partial<InsertUser>) {
    return await User.findByIdAndUpdate(id, updates, { new: true }).select('-password');
  }

  async deleteUser(id: string) {
    return await User.findByIdAndDelete(id);
  }

  async createContactSubmission(contact: InsertContact) {
    const submission = new ContactSubmission(contact);
    return await submission.save();
  }

  async getContactSubmissions() {
    return await ContactSubmission.find().sort({ createdAt: -1 });
  }

  async getDepartments() {
    return await Department.find();
  }

  async getDepartment(id: string) {
    return await Department.findById(id);
  }

  async createDepartment(department: InsertDepartment) {
    const dept = new Department(department);
    return await dept.save();
  }

  async getFaculty() {
    return await Faculty.find();
  }

  async getFacultyMember(id: string) {
    return await Faculty.findById(id);
  }

  async createFacultyMember(faculty: InsertFaculty) {
    const member = new Faculty(faculty);
    return await member.save();
  }

  async getNews() {
    return await News.find().sort({ publishedAt: -1 });
  }

  async getNewsItem(id: string) {
    return await News.findById(id);
  }

  async createNews(news: InsertNews) {
    const item = new News(news);
    return await item.save();
  }

  async getEvents() {
    return await Event.find().sort({ createdAt: -1 });
  }

  async getEvent(id: string) {
    return await Event.findById(id);
  }

  async createEvent(event: InsertEvent) {
    const evt = new Event(event);
    return await evt.save();
  }

  async getApplications() {
    return await Application.find().sort({ createdAt: -1 });
  }

  async getApplication(id: string) {
    return await Application.findById(id);
  }

  async createApplication(application: InsertApplication) {
    const app = new Application(application);
    return await app.save();
  }

  async updateApplicationStatus(id: string, status: string) {
    return await Application.findByIdAndUpdate(
      id,
      { status },
      { new: true }
    );
  }

  // Course methods
  async getCourses(filters?: any) {
    const query = filters || {};
    return await Course.find(query).sort({ createdAt: -1 });
  }

  async getCourse(id: string) {
    return await Course.findById(id);
  }

  async createCourse(course: any) {
    const newCourse = new Course(course);
    return await newCourse.save();
  }

  async updateCourse(id: string, updates: any) {
    return await Course.findByIdAndUpdate(id, updates, { new: true });
  }

  async deleteCourse(id: string) {
    return await Course.findByIdAndDelete(id);
  }

  async getCoursesByInstructor(instructorId: string) {
    return await Course.find({ instructor: instructorId }).sort({ createdAt: -1 });
  }

  // Enrollment methods
  async enrollStudent(studentId: string, courseId: string, studentData: any) {
    // Use atomic update to prevent race conditions
    const course = await Course.findOneAndUpdate(
      { 
        _id: courseId,
        $expr: { $lt: ['$enrolled', '$capacity'] }
      },
      { $inc: { enrolled: 1 } },
      { new: true }
    );
    
    if (!course) {
      throw new Error('Course is full or not found');
    }

    const enrollment = new Enrollment({
      student: studentId,
      studentName: studentData.name,
      studentEmail: studentData.email,
      course: courseId,
      courseCode: course.code,
      courseName: course.name,
      semester: course.semester,
      year: course.year,
    });

    await enrollment.save();

    return enrollment;
  }

  async dropCourse(enrollmentId: string) {
    const enrollment = await Enrollment.findById(enrollmentId);
    if (!enrollment) throw new Error('Enrollment not found');

    enrollment.status = 'dropped';
    await enrollment.save();

    // Decrement enrolled count
    const course = await Course.findById(enrollment.course);
    if (course && course.enrolled > 0) {
      course.enrolled -= 1;
      await course.save();
    }

    return enrollment;
  }

  async getEnrollmentsByStudent(studentId: string) {
    return await Enrollment.find({ student: studentId }).sort({ enrolledAt: -1 });
  }

  async getEnrollmentsByCourse(courseId: string) {
    return await Enrollment.find({ course: courseId }).sort({ enrolledAt: -1 });
  }

  async updateEnrollment(enrollmentId: string, updates: any) {
    return await Enrollment.findByIdAndUpdate(enrollmentId, updates, { new: true });
  }

  async getEnrollment(studentId: string, courseId: string) {
    return await Enrollment.findOne({ student: studentId, course: courseId });
  }

  // Assignment methods
  async createAssignment(assignment: any) {
    const newAssignment = new Assignment(assignment);
    return await newAssignment.save();
  }

  async getAssignments(filters?: any) {
    const query = filters || {};
    return await Assignment.find(query).sort({ createdAt: -1 });
  }

  async getAssignment(id: string) {
    return await Assignment.findById(id);
  }

  async getAssignmentsByCourse(courseId: string) {
    return await Assignment.find({ course: courseId }).sort({ dueDate: 1 });
  }

  async updateAssignment(id: string, updates: any) {
    return await Assignment.findByIdAndUpdate(id, updates, { new: true });
  }

  async deleteAssignment(id: string) {
    return await Assignment.findByIdAndDelete(id);
  }

  // Submission methods
  async createSubmission(submission: any) {
    const newSubmission = new Submission(submission);
    return await newSubmission.save();
  }

  async getSubmission(assignmentId: string, studentId: string) {
    return await Submission.findOne({ assignment: assignmentId, student: studentId });
  }

  async getSubmissionsByAssignment(assignmentId: string) {
    return await Submission.find({ assignment: assignmentId }).sort({ submittedAt: -1 });
  }

  async getSubmissionsByStudent(studentId: string) {
    return await Submission.find({ student: studentId }).sort({ submittedAt: -1 });
  }

  async updateSubmission(id: string, updates: any) {
    return await Submission.findByIdAndUpdate(id, updates, { new: true });
  }

  async gradeSubmission(id: string, grade: number, feedback: string, gradedBy: string) {
    return await Submission.findByIdAndUpdate(
      id,
      {
        grade,
        feedback,
        status: 'graded',
        gradedBy,
        gradedAt: new Date()
      },
      { new: true }
    );
  }

  // Notification methods
  async createNotification(notification: any) {
    const newNotification = new Notification(notification);
    return await newNotification.save();
  }

  async getNotifications(userId: string, unreadOnly: boolean = false) {
    const query: any = { user: userId };
    if (unreadOnly) {
      query.read = false;
    }
    return await Notification.find(query).sort({ createdAt: -1 }).limit(50);
  }

  async markNotificationAsRead(id: string) {
    return await Notification.findByIdAndUpdate(id, { read: true }, { new: true });
  }

  async markAllNotificationsAsRead(userId: string) {
    return await Notification.updateMany({ user: userId, read: false }, { read: true });
  }

  async deleteNotification(id: string) {
    return await Notification.findByIdAndDelete(id);
  }

  async getUnreadNotificationCount(userId: string) {
    return await Notification.countDocuments({ user: userId, read: false });
  }
  // ============================================
  // Digital Resources Methods
  // ============================================
  
  async getDigitalResources(filters?: { category?: string; search?: string; featured?: boolean }) {
    try {
      const query: any = {};
      
      if (filters?.category) {
        query.category = filters.category;
      }
      
      if (filters?.featured !== undefined) {
        query.featured = filters.featured;
      }
      
      if (filters?.search) {
        query.$or = [
          { title: { $regex: filters.search, $options: 'i' } },
          { description: { $regex: filters.search, $options: 'i' } },
          { author: { $regex: filters.search, $options: 'i' } },
          { tags: { $in: [new RegExp(filters.search, 'i')] } }
        ];
      }
      
      const DigitalResource = (await import('./models/DigitalResource')).default;
      return await DigitalResource.find(query).sort({ createdAt: -1 });
    } catch (error) {
      console.error('Error getting digital resources:', error);
      throw error;
    }
  }
  
  async getDigitalResourceById(id: number) {
    try {
      const DigitalResource = (await import('./models/DigitalResource')).default;
      return await DigitalResource.findById(id);
    } catch (error) {
      console.error('Error getting digital resource:', error);
      throw error;
    }
  }
  
  async createDigitalResource(data: any) {
    try {
      const DigitalResource = (await import('./models/DigitalResource')).default;
      const resource = new DigitalResource(data);
      return await resource.save();
    } catch (error) {
      console.error('Error creating digital resource:', error);
      throw error;
    }
  }
  
  async updateDigitalResource(id: number, data: any) {
    try {
      const DigitalResource = (await import('./models/DigitalResource')).default;
      return await DigitalResource.findByIdAndUpdate(id, data, { new: true });
    } catch (error) {
      console.error('Error updating digital resource:', error);
      throw error;
    }
  }
  
  async deleteDigitalResource(id: number) {
    try {
      const DigitalResource = (await import('./models/DigitalResource')).default;
      const result = await DigitalResource.findByIdAndDelete(id);
      return !!result;
    } catch (error) {
      console.error('Error deleting digital resource:', error);
      throw error;
    }
  }
  
  async incrementDownloadCount(id: number) {
    try {
      const DigitalResource = (await import('./models/DigitalResource')).default;
      return await DigitalResource.findByIdAndUpdate(
        id,
        { $inc: { downloads: 1 } },
        { new: true }
      );
    } catch (error) {
      console.error('Error incrementing download count:', error);
      throw error;
    }
  }
  
  async incrementViewCount(id: number) {
    try {
      const DigitalResource = (await import('./models/DigitalResource')).default;
      return await DigitalResource.findByIdAndUpdate(
        id,
        { $inc: { views: 1 } },
        { new: true }
      );
    } catch (error) {
      console.error('Error incrementing view count:', error);
      throw error;
    }
  }

  // ============================================
  // Library Management Methods
  // ============================================
  
  async getBooks(filters?: any) {
    const query = filters || {};
    return await Book.find(query).sort({ createdAt: -1 });
  }

  async getBook(id: string) {
    return await Book.findById(id);
  }

  async createBook(book: any) {
    const newBook = new Book(book);
    return await newBook.save();
  }

  async updateBook(id: string, updates: any) {
    return await Book.findByIdAndUpdate(id, updates, { new: true });
  }

  async deleteBook(id: string) {
    return await Book.findByIdAndDelete(id);
  }

  async getBorrowingTransactions(filters?: any) {
    const query = filters || {};
    return await BorrowingTransaction.find(query)
      .populate('bookId', 'title author isbn')
      .populate('userId', 'firstName lastName email')
      .sort({ borrowDate: -1 });
  }

  async getBorrowingTransaction(id: string) {
    return await BorrowingTransaction.findById(id)
      .populate('bookId', 'title author isbn')
      .populate('userId', 'firstName lastName email');
  }

  async createBorrowingTransaction(transaction: any) {
    const newTransaction = new BorrowingTransaction(transaction);
    return await newTransaction.save();
  }

  async updateBorrowingTransaction(id: string, updates: any) {
    return await BorrowingTransaction.findByIdAndUpdate(id, updates, { new: true });
  }

  async getLibraryUsers(filters?: any) {
    const query = filters || {};
    return await LibraryUserProfile.find(query)
      .populate('userId', 'firstName lastName email')
      .sort({ createdAt: -1 });
  }

  async getLibraryUser(id: string) {
    return await LibraryUserProfile.findById(id)
      .populate('userId', 'firstName lastName email');
  }

  async createLibraryUser(user: any) {
    const newUser = new LibraryUserProfile(user);
    return await newUser.save();
  }

  async updateLibraryUser(id: string, updates: any) {
    return await LibraryUserProfile.findByIdAndUpdate(id, updates, { new: true });
  }

  async getLibraryDigitalResources(filters?: any) {
    const query = filters || {};
    return await LibraryDigitalResource.find(query).sort({ createdAt: -1 });
  }

  async getLibraryDigitalResource(id: string) {
    return await LibraryDigitalResource.findById(id);
  }

  async createLibraryDigitalResource(resource: any) {
    const newResource = new LibraryDigitalResource(resource);
    return await newResource.save();
  }

  async updateLibraryDigitalResource(id: string, updates: any) {
    return await LibraryDigitalResource.findByIdAndUpdate(id, updates, { new: true });
  }

  async deleteLibraryDigitalResource(id: string) {
    return await LibraryDigitalResource.findByIdAndDelete(id);
  }
}

export const storage = new MongoStorage();
