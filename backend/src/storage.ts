import User from './models/User';
import ContactSubmission from './models/ContactSubmission';
import Department from './models/Department';
import Faculty from './models/Faculty';
import News from './models/News';
import Event from './models/Event';
import Application from './models/Application';

export interface InsertUser {
  username: string;
  password: string;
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
  createUser(user: InsertUser): Promise<any>;
  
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
}

export class MongoStorage implements IStorage {
  async getUser(id: string) {
    return await User.findById(id);
  }

  async getUserByUsername(username: string) {
    return await User.findOne({ username });
  }

  async createUser(user: InsertUser) {
    const newUser = new User(user);
    return await newUser.save();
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
}

export const storage = new MongoStorage();
