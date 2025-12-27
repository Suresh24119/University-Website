import { Router, Response, Request } from 'express';
import { z } from 'zod';
import Event from '../../models/Event';
import EventRsvp from '../../models/EventRsvp';
import { authenticateToken, type AuthRequest } from '../../middleware/auth';

const router = Router();

// ============================================
// Get Published Events (public)
// ============================================
router.get('/', async (req: Request, res: Response) => {
  try {
    const page = parseInt(req.query.page as string) || 1;
    const pageSize = parseInt(req.query.pageSize as string) || 10;
    const upcoming = req.query.upcoming === 'true';
    const past = req.query.past === 'true';
    const search = req.query.search as string;

    const filter: any = { status: 'published' };
    
    if (upcoming) {
      filter.start_time = { $gte: new Date() };
    } else if (past) {
      filter.start_time = { $lt: new Date() };
    }
    
    if (search) {
      filter.$text = { $search: search };
    }

    const total = await Event.countDocuments(filter);
    
    const items = await Event.find(filter)
      .select('-organizer_id') // Don't expose internal fields
      .sort({ start_time: upcoming ? 1 : -1 })
      .skip((page - 1) * pageSize)
      .limit(pageSize)
      .lean();

    // Add RSVP counts and availability
    const itemsWithInfo = await Promise.all(
      items.map(async (event: any) => {
        const rsvpCount = await EventRsvp.countDocuments({
          event_id: event._id,
          status: 'registered'
        });
        
        const spotsLeft = event.capacity ? event.capacity - rsvpCount : null;
        const isFull = event.capacity ? rsvpCount >= event.capacity : false;
        
        return {
          ...event,
          rsvpCount,
          spotsLeft,
          isFull
        };
      })
    );

    res.json({
      items: itemsWithInfo,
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
// Get Single Event by Slug (public)
// ============================================
router.get('/slug/:slug', async (req: Request, res: Response) => {
  try {
    const event = await Event.findOne({
      slug: req.params.slug,
      status: 'published'
    }).select('-organizer_id');
    
    if (!event) {
      return res.status(404).json({ error: 'Event not found' });
    }
    
    // Get RSVP info
    const rsvpCount = await EventRsvp.countDocuments({
      event_id: event._id,
      status: 'registered'
    });
    
    const spotsLeft = event.capacity ? event.capacity - rsvpCount : null;
    const isFull = event.capacity ? rsvpCount >= event.capacity : false;
    
    res.json({
      ...event.toObject(),
      rsvpCount,
      spotsLeft,
      isFull
    });
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
});

// ============================================
// Get Single Event by ID (public)
// ============================================
router.get('/:id', async (req: Request, res: Response) => {
  try {
    const event = await Event.findOne({
      _id: req.params.id,
      status: 'published'
    }).select('-organizer_id');
    
    if (!event) {
      return res.status(404).json({ error: 'Event not found' });
    }
    
    // Get RSVP info
    const rsvpCount = await EventRsvp.countDocuments({
      event_id: event._id,
      status: 'registered'
    });
    
    const spotsLeft = event.capacity ? event.capacity - rsvpCount : null;
    const isFull = event.capacity ? rsvpCount >= event.capacity : false;
    
    res.json({
      ...event.toObject(),
      rsvpCount,
      spotsLeft,
      isFull
    });
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
});

// ============================================
// RSVP to Event (authenticated or guest)
// ============================================
const rsvpSchema = z.object({
  external_email: z.string().email().optional()
});

router.post('/:id/rsvp', async (req: Request, res: Response) => {
  try {
    const authReq = req as AuthRequest;
    const userId = authReq.user?.id;
    const { external_email } = rsvpSchema.parse(req.body);
    
    // Must have either user_id or external_email
    if (!userId && !external_email) {
      return res.status(400).json({ error: 'Must be logged in or provide email' });
    }
    
    const event = await Event.findOne({
      _id: req.params.id,
      status: 'published'
    });
    
    if (!event) {
      return res.status(404).json({ error: 'Event not found' });
    }
    
    if (!event.rsvp_enabled) {
      return res.status(400).json({ error: 'RSVP is not enabled for this event' });
    }
    
    // Check if event is in the past
    if (event.isPast()) {
      return res.status(400).json({ error: 'Cannot RSVP to past events' });
    }
    
    // Check capacity
    const currentRsvps = await EventRsvp.countDocuments({
      event_id: event._id,
      status: 'registered'
    });
    
    if (!event.hasCapacity(currentRsvps)) {
      return res.status(400).json({ error: 'Event is at full capacity' });
    }
    
    // Check for existing RSVP
    const existingFilter: any = { event_id: event._id };
    if (userId) {
      existingFilter.user_id = userId;
    } else {
      existingFilter.external_email = external_email;
    }
    
    const existing = await EventRsvp.findOne(existingFilter);
    if (existing) {
      if (existing.status === 'cancelled') {
        // Reactivate cancelled RSVP
        existing.status = 'registered';
        await existing.save();
        return res.json({ success: true, rsvp: existing });
      }
      return res.status(400).json({ error: 'Already registered for this event' });
    }
    
    // Create RSVP
    const rsvpData: any = { event_id: event._id };
    if (userId) {
      rsvpData.user_id = userId;
    } else {
      rsvpData.external_email = external_email;
    }
    
    const rsvp = await EventRsvp.create(rsvpData);
    
    // TODO: Send confirmation email
    
    res.status(201).json({ success: true, rsvp });
  } catch (error: any) {
    res.status(400).json({ error: error.message });
  }
});

// ============================================
// Cancel RSVP (authenticated or by email)
// ============================================
router.delete('/:id/rsvp', async (req: Request, res: Response) => {
  try {
    const authReq = req as AuthRequest;
    const userId = authReq.user?.id;
    const { external_email } = req.body;
    
    if (!userId && !external_email) {
      return res.status(400).json({ error: 'Must be logged in or provide email' });
    }
    
    const filter: any = { event_id: req.params.id };
    if (userId) {
      filter.user_id = userId;
    } else {
      filter.external_email = external_email;
    }
    
    const rsvp = await EventRsvp.findOne(filter);
    
    if (!rsvp) {
      return res.status(404).json({ error: 'RSVP not found' });
    }
    
    rsvp.cancel();
    await rsvp.save();
    
    // TODO: Send cancellation email
    
    res.json({ success: true, message: 'RSVP cancelled successfully' });
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
});

// ============================================
// Get User's RSVPs (authenticated)
// ============================================
router.get('/user/my-rsvps', authenticateToken, async (req: AuthRequest, res: Response) => {
  try {
    const rsvps = await EventRsvp.find({
      user_id: req.user!.id,
      status: 'registered'
    })
      .populate('event_id')
      .sort({ createdAt: -1 });
    
    res.json(rsvps);
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
});

// ============================================
// Get Upcoming Events (featured)
// ============================================
router.get('/featured/upcoming', async (req: Request, res: Response) => {
  try {
    const limit = parseInt(req.query.limit as string) || 5;
    
    const items = await Event.find({
      status: 'published',
      start_time: { $gte: new Date() }
    })
      .select('title slug description location is_online start_time end_time capacity')
      .sort({ start_time: 1 })
      .limit(limit)
      .lean();
    
    res.json(items);
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
});

export default router;
