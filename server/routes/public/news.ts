import { Router, Response, Request } from 'express';
import News from '../../models/News';

const router = Router();

// ============================================
// Get Published News (public)
// ============================================
router.get('/', async (req: Request, res: Response) => {
  try {
    const page = parseInt(req.query.page as string) || 1;
    const pageSize = parseInt(req.query.pageSize as string) || 10;
    const tag = req.query.tag as string;
    const search = req.query.search as string;

    const filter: any = { status: 'published' };
    
    if (tag) {
      filter.tags = tag;
    }
    
    if (search) {
      filter.$text = { $search: search };
    }

    const total = await News.countDocuments(filter);
    
    const items = await News.find(filter)
      .select('-author_id -scheduled_for') // Don't expose internal fields
      .sort({ published_at: -1 })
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
// Get Single News by Slug (public)
// ============================================
router.get('/slug/:slug', async (req: Request, res: Response) => {
  try {
    const news = await News.findOne({
      slug: req.params.slug,
      status: 'published'
    }).select('-author_id -scheduled_for');
    
    if (!news) {
      return res.status(404).json({ error: 'News not found' });
    }
    
    res.json(news);
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
});

// ============================================
// Get Single News by ID (public)
// ============================================
router.get('/:id', async (req: Request, res: Response) => {
  try {
    const news = await News.findOne({
      _id: req.params.id,
      status: 'published'
    }).select('-author_id -scheduled_for');
    
    if (!news) {
      return res.status(404).json({ error: 'News not found' });
    }
    
    res.json(news);
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
});

// ============================================
// Get Latest News (public)
// ============================================
router.get('/featured/latest', async (req: Request, res: Response) => {
  try {
    const limit = parseInt(req.query.limit as string) || 5;
    
    const items = await News.find({ status: 'published' })
      .select('title slug summary cover_image_url published_at tags')
      .sort({ published_at: -1 })
      .limit(limit)
      .lean();
    
    res.json(items);
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
});

// ============================================
// Get All Tags (public)
// ============================================
router.get('/meta/tags', async (req: Request, res: Response) => {
  try {
    const tags = await News.aggregate([
      { $match: { status: 'published' } },
      { $unwind: '$tags' },
      { $group: { _id: '$tags', count: { $sum: 1 } } },
      { $sort: { count: -1 } },
      { $limit: 50 }
    ]);
    
    res.json(tags.map(t => ({ tag: t._id, count: t.count })));
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
});

export default router;
