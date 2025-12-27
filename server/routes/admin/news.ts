import { Router, Response } from 'express';
import { z } from 'zod';
import News from '../../models/News';
import AuditLog from '../../models/AuditLog';
import { authenticateToken, authorizeRoles, type AuthRequest } from '../../middleware/auth';
import { newsScheduler } from '../../services/scheduler';

const router = Router();

// Validation schemas
const createNewsSchema = z.object({
  title: z.string().min(1).max(200),
  slug: z.string().regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/).optional(),
  summary: z.string().max(500).optional(),
  content: z.string().min(1),
  status: z.enum(['draft', 'scheduled', 'published', 'archived']).default('draft'),
  scheduled_for: z.string().datetime().optional(),
  cover_image_url: z.string().url().optional(),
  tags: z.array(z.string()).default([])
});

const updateNewsSchema = createNewsSchema.partial();

const scheduleNewsSchema = z.object({
  scheduled_for: z.string().datetime()
});

// Apply authentication and authorization to all routes
router.use(authenticateToken);
router.use(authorizeRoles('admin', 'faculty'));

// ============================================
// List News (with pagination, filtering, search)
// ============================================
router.get('/', async (req: AuthRequest, res: Response) => {
  try {
    const page = parseInt(req.query.page as string) || 1;
    const pageSize = parseInt(req.query.pageSize as string) || 20;
    const status = req.query.status as string;
    const search = req.query.search as string;
    const sortBy = (req.query.sortBy as string) || 'createdAt';
    const sortOrder = (req.query.sortOrder as string) === 'asc' ? 1 : -1;

    const filter: any = {};
    
    // Status filter
    if (status && ['draft', 'scheduled', 'published', 'archived'].includes(status)) {
      filter.status = status;
    }
    
    // Full-text search
    if (search) {
      filter.$text = { $search: search };
    }

    // Get total count
    const total = await News.countDocuments(filter);
    
    // Get paginated results
    const items = await News.find(filter)
      .populate('author_id', 'firstName lastName email')
      .sort({ [sortBy]: sortOrder })
      .skip((page - 1) * pageSize)
      .limit(pageSize)
      .lean();

    res.json({
      items,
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

// ============================================
// Get Single News Item
// ============================================
router.get('/:id', async (req: AuthRequest, res: Response) => {
  try {
    const news = await News.findById(req.params.id)
      .populate('author_id', 'firstName lastName email');
    
    if (!news) {
      return res.status(404).json({ error: 'News not found' });
    }
    
    res.json(news);
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
});

// ============================================
// Create News
// ============================================
router.post('/', async (req: AuthRequest, res: Response) => {
  try {
    const data = createNewsSchema.parse(req.body);
    
    // Convert scheduled_for to Date if provided
    const newsData: any = {
      ...data,
      author_id: req.user!.id
    };
    
    if (data.scheduled_for) {
      newsData.scheduled_for = new Date(data.scheduled_for);
    }
    
    const news = await News.create(newsData);
    
    // Audit log
    await AuditLog.log(
      'create',
      'news',
      req.user!.id,
      news._id,
      { title: news.title, status: news.status },
      req.ip,
      req.get('user-agent')
    );
    
    res.status(201).json(news);
  } catch (error: any) {
    if (error.code === 11000) {
      return res.status(400).json({ error: 'Slug already exists' });
    }
    res.status(400).json({ error: error.message });
  }
});

// ============================================
// Update News
// ============================================
router.put('/:id', async (req: AuthRequest, res: Response) => {
  try {
    const data = updateNewsSchema.parse(req.body);
    
    // Convert scheduled_for to Date if provided
    const updateData: any = { ...data };
    if (data.scheduled_for) {
      updateData.scheduled_for = new Date(data.scheduled_for);
    }
    
    const news = await News.findByIdAndUpdate(
      req.params.id,
      updateData,
      { new: true, runValidators: true }
    );
    
    if (!news) {
      return res.status(404).json({ error: 'News not found' });
    }
    
    // Audit log
    await AuditLog.log(
      'update',
      'news',
      req.user!.id,
      news._id,
      { title: news.title, changes: Object.keys(data) },
      req.ip,
      req.get('user-agent')
    );
    
    res.json(news);
  } catch (error: any) {
    if (error.code === 11000) {
      return res.status(400).json({ error: 'Slug already exists' });
    }
    res.status(400).json({ error: error.message });
  }
});

// ============================================
// Delete News (soft delete - archive)
// ============================================
router.delete('/:id', async (req: AuthRequest, res: Response) => {
  try {
    const news = await News.findByIdAndUpdate(
      req.params.id,
      { status: 'archived' },
      { new: true }
    );
    
    if (!news) {
      return res.status(404).json({ error: 'News not found' });
    }
    
    // Cancel scheduled job if exists
    newsScheduler.cancelJob(req.params.id);
    
    // Audit log
    await AuditLog.log(
      'archive',
      'news',
      req.user!.id,
      news._id,
      { title: news.title },
      req.ip,
      req.get('user-agent')
    );
    
    res.json({ success: true, message: 'News archived successfully' });
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
});

// ============================================
// Publish News Immediately
// ============================================
router.post('/:id/publish', async (req: AuthRequest, res: Response) => {
  try {
    const news = await News.findById(req.params.id);
    
    if (!news) {
      return res.status(404).json({ error: 'News not found' });
    }
    
    if (!news.canPublish()) {
      return res.status(400).json({ error: 'News cannot be published in current state' });
    }
    
    news.publish();
    await news.save();
    
    // Audit log
    await AuditLog.log(
      'publish',
      'news',
      req.user!.id,
      news._id,
      { title: news.title },
      req.ip,
      req.get('user-agent')
    );
    
    res.json(news);
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
});

// ============================================
// Schedule News for Future Publishing
// ============================================
router.post('/:id/schedule', async (req: AuthRequest, res: Response) => {
  try {
    const { scheduled_for } = scheduleNewsSchema.parse(req.body);
    const scheduledDate = new Date(scheduled_for);
    
    if (scheduledDate <= new Date()) {
      return res.status(400).json({ error: 'Scheduled date must be in the future' });
    }
    
    const news = await News.findByIdAndUpdate(
      req.params.id,
      {
        scheduled_for: scheduledDate,
        status: 'scheduled'
      },
      { new: true, runValidators: true }
    );
    
    if (!news) {
      return res.status(404).json({ error: 'News not found' });
    }
    
    // Schedule the publish job
    newsScheduler.schedulePublish(news._id.toString(), scheduledDate);
    
    // Audit log
    await AuditLog.log(
      'schedule',
      'news',
      req.user!.id,
      news._id,
      { title: news.title, scheduled_for: scheduledDate },
      req.ip,
      req.get('user-agent')
    );
    
    res.json(news);
  } catch (error: any) {
    res.status(400).json({ error: error.message });
  }
});

// ============================================
// Unpublish News (revert to draft)
// ============================================
router.post('/:id/unpublish', async (req: AuthRequest, res: Response) => {
  try {
    const news = await News.findByIdAndUpdate(
      req.params.id,
      { status: 'draft', published_at: null },
      { new: true }
    );
    
    if (!news) {
      return res.status(404).json({ error: 'News not found' });
    }
    
    // Audit log
    await AuditLog.log(
      'unpublish',
      'news',
      req.user!.id,
      news._id,
      { title: news.title },
      req.ip,
      req.get('user-agent')
    );
    
    res.json(news);
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
});

// ============================================
// Bulk Operations
// ============================================
router.post('/bulk/delete', async (req: AuthRequest, res: Response) => {
  try {
    const { ids } = z.object({ ids: z.array(z.string()) }).parse(req.body);
    
    const result = await News.updateMany(
      { _id: { $in: ids } },
      { status: 'archived' }
    );
    
    // Audit log
    await AuditLog.log(
      'bulk_archive',
      'news',
      req.user!.id,
      undefined,
      { count: result.modifiedCount, ids },
      req.ip,
      req.get('user-agent')
    );
    
    res.json({ success: true, count: result.modifiedCount });
  } catch (error: any) {
    res.status(400).json({ error: error.message });
  }
});

router.post('/bulk/publish', async (req: AuthRequest, res: Response) => {
  try {
    const { ids } = z.object({ ids: z.array(z.string()) }).parse(req.body);
    
    const result = await News.updateMany(
      { _id: { $in: ids }, status: { $in: ['draft', 'scheduled'] } },
      { status: 'published', published_at: new Date() }
    );
    
    // Audit log
    await AuditLog.log(
      'bulk_publish',
      'news',
      req.user!.id,
      undefined,
      { count: result.modifiedCount, ids },
      req.ip,
      req.get('user-agent')
    );
    
    res.json({ success: true, count: result.modifiedCount });
  } catch (error: any) {
    res.status(400).json({ error: error.message });
  }
});

export default router;
