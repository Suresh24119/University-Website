import { Router, Response } from 'express';
import { z } from 'zod';
import Book from '../../models/Book';
import BorrowingTransaction from '../../models/BorrowingTransaction';
import LibraryUserProfile from '../../models/LibraryUserProfile';
import LibraryDigitalResource from '../../models/LibraryDigitalResource';
import User from '../../models/User';
import AuditLog from '../../models/AuditLog';
import { authenticateToken, authorizeRoles, type AuthRequest } from '../../middleware/auth';

const router = Router();

// Validation schemas
const createBookSchema = z.object({
  isbn: z.string().min(10).max(17),
  title: z.string().min(1).max(200),
  author: z.string().min(1).max(100),
  publisher: z.string().min(1).max(100),
  publishedYear: z.number().int().min(1000).max(new Date().getFullYear()),
  category: z.string().min(1).max(50),
  subcategory: z.string().optional(),
  language: z.string().default('English'),
  pages: z.number().int().min(1),
  edition: z.string().optional(),
  description: z.string().optional(),
  location: z.object({
    section: z.string().min(1),
    shelf: z.string().min(1),
    position: z.string().min(1)
  }),
  condition: z.enum(['excellent', 'good', 'fair', 'poor']).default('good'),
  price: z.number().min(0).optional(),
  copies: z.object({
    total: z.number().int().min(1),
    available: z.number().int().min(0).optional()
  }),
  tags: z.array(z.string()).default([]),
  attachments: z.object({
    coverImage: z.string().url().optional(),
    pdf: z.string().url().optional(),
    additionalImages: z.array(z.string().url()).optional()
  }).optional()
});

const updateBookSchema = createBookSchema.partial();

const borrowBookSchema = z.object({
  bookId: z.string(),
  userId: z.string(),
  dueDate: z.string().datetime().optional()
});

const returnBookSchema = z.object({
  transactionId: z.string(),
  condition: z.enum(['excellent', 'good', 'fair', 'poor']).optional(),
  notes: z.string().optional()
});

const createDigitalResourceSchema = z.object({
  title: z.string().min(1).max(200),
  type: z.enum(['ebook', 'journal', 'database', 'video', 'audio', 'course', 'archive', 'research-database']),
  category: z.string().min(1).max(100),
  description: z.string().min(1),
  url: z.string().url(),
  accessType: z.enum(['free', 'licensed', 'subscription']),
  licenseInfo: z.object({
    provider: z.string().optional(),
    expiryDate: z.string().datetime().optional(),
    maxUsers: z.number().int().min(1).optional(),
    currentUsers: z.number().int().min(0).default(0)
  }).optional(),
  accessPermissions: z.array(z.enum(['student', 'faculty', 'staff', 'admin'])).default(['student', 'faculty', 'staff']),
  featured: z.boolean().default(false),
  tags: z.array(z.string()).default([]),
  attachments: z.object({
    thumbnail: z.string().url().optional(),
    preview: z.string().url().optional(),
    documents: z.array(z.string().url()).optional(),
    // Video-specific attachments
    videoFiles: z.array(z.object({
      quality: z.string(),
      url: z.string().url(),
      fileSize: z.number(),
      format: z.string()
    })).optional(),
    subtitles: z.array(z.object({
      language: z.string(),
      url: z.string().url(),
      label: z.string()
    })).optional(),
    transcript: z.string().url().optional(),
    slides: z.string().url().optional()
  }).optional(),
  metadata: z.object({
    author: z.string().optional(),
    publisher: z.string().optional(),
    publishedDate: z.string().datetime().optional(),
    isbn: z.string().optional(),
    doi: z.string().optional(),
    duration: z.number().min(0).optional(),
    fileSize: z.number().min(0).optional(),
    language: z.string().default('English'),
    // Video-specific metadata
    videoMetadata: z.object({
      resolution: z.string().optional(),
      format: z.string().optional(),
      codec: z.string().optional(),
      bitrate: z.number().optional(),
      fps: z.number().optional(),
      hasSubtitles: z.boolean().default(false),
      hasTranscript: z.boolean().default(false),
      chapters: z.array(z.object({
        title: z.string(),
        startTime: z.number(),
        endTime: z.number(),
        description: z.string().optional()
      })).optional()
    }).optional()
  }).optional()
});

const updateDigitalResourceSchema = createDigitalResourceSchema.partial();

// Apply authentication and authorization
router.use(authenticateToken);
router.use(authorizeRoles('admin', 'faculty'));

// ============================================
// Books Management
// ============================================

// List books with pagination and filtering
router.get('/books', async (req: AuthRequest, res: Response) => {
  try {
    const page = parseInt(req.query.page as string) || 1;
    const pageSize = parseInt(req.query.pageSize as string) || 20;
    const category = req.query.category as string;
    const status = req.query.status as string;
    const search = req.query.search as string;
    const sortBy = (req.query.sortBy as string) || 'title';
    const sortOrder = (req.query.sortOrder as string) === 'desc' ? -1 : 1;

    const filter: any = {};
    
    if (category) filter.category = category;
    if (status) filter.status = status;
    if (search) {
      filter.$text = { $search: search };
    }

    const total = await Book.countDocuments(filter);
    
    const books = await Book.find(filter)
      .sort({ [sortBy]: sortOrder })
      .skip((page - 1) * pageSize)
      .limit(pageSize)
      .lean();

    res.json({
      books,
      pagination: {
        page,
        pageSize,
        total,
        totalPages: Math.ceil(total / pageSize)
      }
    });
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
});

// Get single book
router.get('/books/:id', async (req: AuthRequest, res: Response) => {
  try {
    const book = await Book.findById(req.params.id);
    if (!book) {
      return res.status(404).json({ error: 'Book not found' });
    }
    res.json(book);
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
});

// Create book
router.post('/books', async (req: AuthRequest, res: Response) => {
  try {
    const data = createBookSchema.parse(req.body);
    
    // Set available copies to total if not specified
    if (!data.copies.available) {
      data.copies.available = data.copies.total;
    }
    
    const bookData = {
      ...data,
      copies: {
        total: data.copies.total,
        available: data.copies.available,
        borrowed: 0,
        reserved: 0
      }
    };
    
    const book = await Book.create(bookData);
    
    await AuditLog.log(
      'create',
      'book',
      req.user!.id,
      book._id,
      { title: book.title, isbn: book.isbn },
      req.ip,
      req.get('user-agent')
    );
    
    res.status(201).json(book);
  } catch (error: any) {
    if (error.code === 11000) {
      return res.status(400).json({ error: 'ISBN already exists' });
    }
    res.status(400).json({ error: error.message });
  }
});

// Update book
router.put('/books/:id', async (req: AuthRequest, res: Response) => {
  try {
    const data = updateBookSchema.parse(req.body);
    
    const book = await Book.findByIdAndUpdate(
      req.params.id,
      data,
      { new: true, runValidators: true }
    );
    
    if (!book) {
      return res.status(404).json({ error: 'Book not found' });
    }
    
    await AuditLog.log(
      'update',
      'book',
      req.user!.id,
      book._id,
      { title: book.title, changes: Object.keys(data) },
      req.ip,
      req.get('user-agent')
    );
    
    res.json(book);
  } catch (error: any) {
    if (error.code === 11000) {
      return res.status(400).json({ error: 'ISBN already exists' });
    }
    res.status(400).json({ error: error.message });
  }
});

// Delete book
router.delete('/books/:id', async (req: AuthRequest, res: Response) => {
  try {
    const book = await Book.findById(req.params.id);
    if (!book) {
      return res.status(404).json({ error: 'Book not found' });
    }
    
    // Check if book has active transactions
    const activeTransactions = await BorrowingTransaction.countDocuments({
      bookId: book._id,
      status: { $in: ['active', 'overdue'] }
    });
    
    if (activeTransactions > 0) {
      return res.status(400).json({ 
        error: 'Cannot delete book with active borrowing transactions' 
      });
    }
    
    await Book.findByIdAndDelete(req.params.id);
    
    await AuditLog.log(
      'delete',
      'book',
      req.user!.id,
      book._id,
      { title: book.title, isbn: book.isbn },
      req.ip,
      req.get('user-agent')
    );
    
    res.json({ success: true, message: 'Book deleted successfully' });
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
});

// ============================================
// Borrowing Transactions
// ============================================

// List transactions with pagination and filtering
router.get('/transactions', async (req: AuthRequest, res: Response) => {
  try {
    const page = parseInt(req.query.page as string) || 1;
    const pageSize = parseInt(req.query.pageSize as string) || 20;
    const status = req.query.status as string;
    const userId = req.query.userId as string;
    const overdue = req.query.overdue === 'true';
    const sortBy = (req.query.sortBy as string) || 'borrowDate';
    const sortOrder = (req.query.sortOrder as string) === 'asc' ? 1 : -1;

    const filter: any = {};
    
    if (status) filter.status = status;
    if (userId) filter.userId = userId;
    if (overdue) {
      filter.status = 'active';
      filter.dueDate = { $lt: new Date() };
    }

    const total = await BorrowingTransaction.countDocuments(filter);
    
    const transactions = await BorrowingTransaction.find(filter)
      .populate('bookId', 'title author isbn')
      .populate('userId', 'firstName lastName email')
      .populate('issuedBy', 'firstName lastName')
      .populate('returnedTo', 'firstName lastName')
      .sort({ [sortBy]: sortOrder })
      .skip((page - 1) * pageSize)
      .limit(pageSize);

    res.json({
      transactions,
      pagination: {
        page,
        pageSize,
        total,
        totalPages: Math.ceil(total / pageSize)
      }
    });
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
});

// Issue book (create borrowing transaction)
router.post('/transactions/borrow', async (req: AuthRequest, res: Response) => {
  try {
    const { bookId, userId, dueDate } = borrowBookSchema.parse(req.body);
    
    const book = await Book.findById(bookId);
    if (!book) {
      return res.status(404).json({ error: 'Book not found' });
    }
    
    if (!(book as any).isAvailable()) {
      return res.status(400).json({ error: 'Book is not available for borrowing' });
    }
    
    const user = await User.findById(userId);
    if (!user) {
      return res.status(404).json({ error: 'User not found' });
    }
    
    // Check if user already has this book
    const existingTransaction = await BorrowingTransaction.findOne({
      bookId,
      userId,
      status: { $in: ['active', 'overdue'] }
    });
    
    if (existingTransaction) {
      return res.status(400).json({ error: 'User already has this book borrowed' });
    }
    
    // Calculate due date based on user type
    const defaultDueDate = new Date();
    const loanPeriod = user.role === 'student' ? 14 : user.role === 'faculty' ? 30 : 21;
    defaultDueDate.setDate(defaultDueDate.getDate() + loanPeriod);
    
    const transaction = await BorrowingTransaction.create({
      bookId,
      userId,
      userType: user.role,
      dueDate: dueDate ? new Date(dueDate) : defaultDueDate,
      issuedBy: req.user!.id,
      maxRenewals: user.role === 'faculty' ? 3 : 2
    });
    
    // Update book availability
    (book as any).borrow();
    await book.save();
    
    await AuditLog.log(
      'borrow',
      'book',
      req.user!.id,
      book._id,
      { 
        title: book.title, 
        borrower: `${user.firstName} ${user.lastName}`,
        dueDate: transaction.dueDate
      },
      req.ip,
      req.get('user-agent')
    );
    
    const populatedTransaction = await BorrowingTransaction.findById(transaction._id)
      .populate('bookId', 'title author isbn')
      .populate('userId', 'firstName lastName email');
    
    res.status(201).json(populatedTransaction);
  } catch (error: any) {
    res.status(400).json({ error: error.message });
  }
});

// Return book
router.put('/transactions/:id/return', async (req: AuthRequest, res: Response) => {
  try {
    const { condition, notes } = returnBookSchema.parse(req.body);
    
    const transaction = await BorrowingTransaction.findById(req.params.id)
      .populate('bookId')
      .populate('userId', 'firstName lastName');
    
    if (!transaction) {
      return res.status(404).json({ error: 'Transaction not found' });
    }
    
    if (transaction.status === 'returned') {
      return res.status(400).json({ error: 'Book already returned' });
    }
    
    const book = transaction.bookId as any;
    const user = transaction.userId as any;
    
    // Calculate fine if overdue
    const fine = transaction.calculateFine();
    
    // Update transaction
    transaction.returnDate = new Date();
    transaction.status = 'returned';
    transaction.fineAmount = fine;
    transaction.returnedTo = req.user!.id;
    if (notes) transaction.notes = notes;
    
    await transaction.save();
    
    // Update book availability and condition
    (book as any).return();
    if (condition) book.condition = condition;
    await book.save();
    
    await AuditLog.log(
      'return',
      'book',
      req.user!.id,
      book._id,
      { 
        title: book.title, 
        borrower: `${user.firstName} ${user.lastName}`,
        fine: fine
      },
      req.ip,
      req.get('user-agent')
    );
    
    res.json(transaction);
  } catch (error: any) {
    res.status(400).json({ error: error.message });
  }
});

// Renew book
router.post('/transactions/:id/renew', async (req: AuthRequest, res: Response) => {
  try {
    const transaction = await BorrowingTransaction.findById(req.params.id)
      .populate('bookId', 'title')
      .populate('userId', 'firstName lastName');
    
    if (!transaction) {
      return res.status(404).json({ error: 'Transaction not found' });
    }
    
    if (!transaction.canRenew()) {
      return res.status(400).json({ 
        error: 'Book cannot be renewed (max renewals reached or overdue)' 
      });
    }
    
    // Extend due date by loan period
    const loanPeriod = transaction.userType === 'student' ? 14 : 
                      transaction.userType === 'faculty' ? 30 : 21;
    const newDueDate = new Date(transaction.dueDate);
    newDueDate.setDate(newDueDate.getDate() + loanPeriod);
    
    transaction.dueDate = newDueDate;
    transaction.renewalCount++;
    await transaction.save();
    
    const book = transaction.bookId as any;
    const user = transaction.userId as any;
    
    await AuditLog.log(
      'renew',
      'book',
      req.user!.id,
      book._id,
      { 
        title: book.title, 
        borrower: `${user.firstName} ${user.lastName}`,
        newDueDate: newDueDate,
        renewalCount: transaction.renewalCount
      },
      req.ip,
      req.get('user-agent')
    );
    
    res.json(transaction);
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
});

// Get overdue transactions
router.get('/transactions/overdue', async (req: AuthRequest, res: Response) => {
  try {
    const transactions = await BorrowingTransaction.find({
      status: 'active',
      dueDate: { $lt: new Date() }
    })
    .populate('bookId', 'title author isbn')
    .populate('userId', 'firstName lastName email')
    .sort({ dueDate: 1 });

    res.json(transactions);
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
});

// ============================================
// Library Users Management
// ============================================

// List library users
router.get('/users', async (req: AuthRequest, res: Response) => {
  try {
    const page = parseInt(req.query.page as string) || 1;
    const pageSize = parseInt(req.query.pageSize as string) || 20;
    const membershipType = req.query.membershipType as string;
    const accountStatus = req.query.accountStatus as string;
    const search = req.query.search as string;

    const filter: any = {};
    
    if (membershipType) filter.membershipType = membershipType;
    if (accountStatus) filter.accountStatus = accountStatus;
    if (search) {
      // Search in user details
      const users = await User.find({
        $or: [
          { firstName: new RegExp(search, 'i') },
          { lastName: new RegExp(search, 'i') },
          { email: new RegExp(search, 'i') }
        ]
      }).select('_id');
      
      filter.userId = { $in: users.map(u => u._id) };
    }

    const total = await LibraryUserProfile.countDocuments(filter);
    
    const profiles = await LibraryUserProfile.find(filter)
      .populate('userId', 'firstName lastName email')
      .sort({ createdAt: -1 })
      .skip((page - 1) * pageSize)
      .limit(pageSize);

    res.json({
      users: profiles,
      pagination: {
        page,
        pageSize,
        total,
        totalPages: Math.ceil(total / pageSize)
      }
    });
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
});

// Get library statistics
router.get('/stats', async (req: AuthRequest, res: Response) => {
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
      Book.countDocuments(),
      Book.countDocuments({ status: 'available', 'copies.available': { $gt: 0 } }),
      Book.aggregate([
        { $group: { _id: null, total: { $sum: '$copies.borrowed' } } }
      ]).then(result => result[0]?.total || 0),
      LibraryUserProfile.countDocuments({ accountStatus: 'active' }),
      BorrowingTransaction.countDocuments({ status: 'active' }),
      BorrowingTransaction.countDocuments({ 
        status: 'active', 
        dueDate: { $lt: new Date() } 
      }),
      LibraryDigitalResource.countDocuments()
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

// Get book categories
router.get('/categories', async (req: AuthRequest, res: Response) => {
  try {
    const categories = await Book.distinct('category');
    res.json(categories);
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
});

// ============================================
// Digital Resources Management
// ============================================

// List digital resources with pagination and filtering
router.get('/digital-resources', async (req: AuthRequest, res: Response) => {
  try {
    const page = parseInt(req.query.page as string) || 1;
    const pageSize = parseInt(req.query.pageSize as string) || 20;
    const type = req.query.type as string;
    const category = req.query.category as string;
    const accessType = req.query.accessType as string;
    const featured = req.query.featured === 'true';
    const search = req.query.search as string;
    const sortBy = (req.query.sortBy as string) || 'createdAt';
    const sortOrder = (req.query.sortOrder as string) === 'asc' ? 1 : -1;

    const filter: any = {};
    
    if (type) filter.type = type;
    if (category) filter.category = category;
    if (accessType) filter.accessType = accessType;
    if (featured) filter.featured = true;
    if (search) {
      filter.$text = { $search: search };
    }

    const total = await LibraryDigitalResource.countDocuments(filter);
    
    const resources = await LibraryDigitalResource.find(filter)
      .sort({ [sortBy]: sortOrder })
      .skip((page - 1) * pageSize)
      .limit(pageSize)
      .lean();

    res.json({
      resources,
      pagination: {
        page,
        pageSize,
        total,
        totalPages: Math.ceil(total / pageSize)
      }
    });
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
});

// Get single digital resource
router.get('/digital-resources/:id', async (req: AuthRequest, res: Response) => {
  try {
    const resource = await LibraryDigitalResource.findById(req.params.id);
    if (!resource) {
      return res.status(404).json({ error: 'Digital resource not found' });
    }
    res.json(resource);
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
});

// Create digital resource
router.post('/digital-resources', async (req: AuthRequest, res: Response) => {
  try {
    const data = createDigitalResourceSchema.parse(req.body);
    
    // Convert date strings to Date objects
    const resourceData: any = { ...data };
    if (data.licenseInfo?.expiryDate) {
      resourceData.licenseInfo.expiryDate = new Date(data.licenseInfo.expiryDate);
    }
    if (data.metadata?.publishedDate) {
      resourceData.metadata.publishedDate = new Date(data.metadata.publishedDate);
    }
    
    const resource = await LibraryDigitalResource.create(resourceData);
    
    await AuditLog.log(
      'create',
      'digital_resource',
      req.user!.id,
      resource._id,
      { title: resource.title, type: resource.type },
      req.ip,
      req.get('user-agent')
    );
    
    res.status(201).json(resource);
  } catch (error: any) {
    res.status(400).json({ error: error.message });
  }
});

// Update digital resource
router.put('/digital-resources/:id', async (req: AuthRequest, res: Response) => {
  try {
    const data = updateDigitalResourceSchema.parse(req.body);
    
    // Convert date strings to Date objects
    const updateData: any = { ...data };
    if (data.licenseInfo?.expiryDate) {
      updateData.licenseInfo.expiryDate = new Date(data.licenseInfo.expiryDate);
    }
    if (data.metadata?.publishedDate) {
      updateData.metadata.publishedDate = new Date(data.metadata.publishedDate);
    }
    
    const resource = await LibraryDigitalResource.findByIdAndUpdate(
      req.params.id,
      updateData,
      { new: true, runValidators: true }
    );
    
    if (!resource) {
      return res.status(404).json({ error: 'Digital resource not found' });
    }
    
    await AuditLog.log(
      'update',
      'digital_resource',
      req.user!.id,
      resource._id,
      { title: resource.title, changes: Object.keys(data) },
      req.ip,
      req.get('user-agent')
    );
    
    res.json(resource);
  } catch (error: any) {
    res.status(400).json({ error: error.message });
  }
});

// Delete digital resource
router.delete('/digital-resources/:id', async (req: AuthRequest, res: Response) => {
  try {
    const resource = await LibraryDigitalResource.findByIdAndDelete(req.params.id);
    
    if (!resource) {
      return res.status(404).json({ error: 'Digital resource not found' });
    }
    
    await AuditLog.log(
      'delete',
      'digital_resource',
      req.user!.id,
      resource._id,
      { title: resource.title, type: resource.type },
      req.ip,
      req.get('user-agent')
    );
    
    res.json({ success: true, message: 'Digital resource deleted successfully' });
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
});

// Toggle featured status
router.patch('/digital-resources/:id/featured', async (req: AuthRequest, res: Response) => {
  try {
    const resource = await LibraryDigitalResource.findById(req.params.id);
    
    if (!resource) {
      return res.status(404).json({ error: 'Digital resource not found' });
    }
    
    resource.featured = !resource.featured;
    await resource.save();
    
    await AuditLog.log(
      'toggle_featured',
      'digital_resource',
      req.user!.id,
      resource._id,
      { title: resource.title, featured: resource.featured },
      req.ip,
      req.get('user-agent')
    );
    
    res.json(resource);
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
});

// Get digital resource categories
router.get('/digital-resources-categories', async (req: AuthRequest, res: Response) => {
  try {
    const categories = await LibraryDigitalResource.distinct('category');
    res.json(categories);
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
});

// Get digital resource types with counts
router.get('/digital-resources-types', async (req: AuthRequest, res: Response) => {
  try {
    const types = await LibraryDigitalResource.aggregate([
      { $group: { _id: '$type', count: { $sum: 1 } } },
      { $sort: { _id: 1 } }
    ]);
    res.json(types);
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
});

export default router;