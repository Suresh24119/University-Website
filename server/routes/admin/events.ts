import { Router, Response } from 'express';
import { z } from 'zod';
import Event from '../../models/Event';
import EventRsvp from '../../models/EventRsvp';
import AuditLog from '../../models/AuditLog';
import { authenticateToken, authorizeRoles, type AuthRequest } from '../../middleware/auth';

const router = Router();

// Validation schemas
const createEventSchema = z.object({
  title: z.string().min(1).max(200),
  slug: z.string().regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/).optional(),
  description: z.string().optional(),
  location: z.string().optional(),
  is_online: z.boolean().default(false),
  start_time: z.string().datetime(),
  end_time: z.string().datetime().optional(),
  recurring_rule: z.string().optional(),
  capacity: z.number().int().min(0).optional(),
  rsvp_enabled: z.boolean().default(true),
  assets: z.array(z.object({
    type: z.enum(['image', 'video', 'document']),
    url: z.string().url(),
    name: z.string().optional()
  })).default([]),
  status: z.enum(['draft', 'published', 'cancelled']).default('draft')
});

const updateEventSchema = createEventSchema.partial();

// Apply authentication and authorization
router.use(authenticateToken);
router.use(authorizeRoles('admin', 'faculty'));

// ============================================
// List Events (with pagination, filtering)
// ============================================
router.get('/', async (req: AuthRequest, res: Response) => {
  try {
    const page = parseInt(req.query.page as string) || 1;
    const pageSize = parseInt(req.query.pageSize as string) || 20;
    const status = req.query.status as string;
    const search = req.query.search as string;
    const upcoming = req.query.upcoming === 'true';
    const past = req.query.past === 'true';
    const sortBy = (req.query.sortBy as string) || 'start_time';
    const sortOrder = (req.query.sortOrder as string) === 'asc' ? 1 : -1;

    const filter: any = {};
    
    if (status && ['draft', 'published', 'cancelled'].includes(status)) {
      filter.status = status;
    }
    
    if (search) {
      filter.$text = { $search: search };
    }
    
    if (upcoming) {
      filter.start_time = { $gte: new Date() };
      filter.status = 'published';
    }
    
    if (past) {
      filter.start_time = { $lt: new Date() };
    }

    const total = await Event.countDocuments(filter);
    
    const items = await Event.find(filter)
      .populate('organizer_id', 'firstName lastName email')
      .sort({ [sortBy]: sortOrder })
      .skip((page - 1) * pageSize)
      .limit(pageSize)
      .lean();

    // Add RSVP counts
    const itemsWithRsvps = await Promise.all(
      items.map(async (event: any) => {
        const rsvpCount = await EventRsvp.countDocuments({
          event_id: event._id,
          status: 'registered'
        });
        return { ...event, rsvpCount };
      })
    );

    res.json({
      items: itemsWithRsvps,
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
// Get Single Event
// ============================================
router.get('/:id', async (req: AuthRequest, res: Response) => {
  try {
    const event = await Event.findById(req.params.id)
      .populate('organizer_id', 'firstName lastName email');
    
    if (!event) {
      return res.status(404).json({ error: 'Event not found' });
    }
    
    // Get RSVP stats
    const rsvpStats = await EventRsvp.aggregate([
      { $match: { event_id: event._id } },
      { $group: { _id: '$status', count: { $sum: 1 } } }
    ]);
    
    const stats = {
      registered: 0,
      cancelled: 0,
      attended: 0
    };
    
    rsvpStats.forEach((stat: any) => {
      stats[stat._id as keyof typeof stats] = stat.count;
    });
    
    res.json({ ...event.toObject(), rsvpStats: stats });
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
});

// ============================================
// Create Event
// ============================================
router.post('/', async (req: AuthRequest, res: Response) => {
  try {
    const data = createEventSchema.parse(req.body);
    
    const eventData: any = {
      ...data,
      start_time: new Date(data.start_time),
      organizer_id: req.user!.id
    };
    
    if (data.end_time) {
      eventData.end_time = new Date(data.end_time);
    }
    
    const event = await Event.create(eventData);
    
    await AuditLog.log(
      'create',
      'event',
      req.user!.id,
      event._id,
      { title: event.title, start_time: event.start_time },
      req.ip,
      req.get('user-agent')
    );
    
    res.status(201).json(event);
  } catch (error: any) {
    if (error.code === 11000) {
      return res.status(400).json({ error: 'Slug already exists' });
    }
    res.status(400).json({ error: error.message });
  }
});

// ============================================
// Update Event
// ============================================
router.put('/:id', async (req: AuthRequest, res: Response) => {
  try {
    const data = updateEventSchema.parse(req.body);
    
    const updateData: any = { ...data };
    if (data.start_time) {
      updateData.start_time = new Date(data.start_time);
    }
    if (data.end_time) {
      updateData.end_time = new Date(data.end_time);
    }
    
    const event = await Event.findByIdAndUpdate(
      req.params.id,
      updateData,
      { new: true, runValidators: true }
    );
    
    if (!event) {
      return res.status(404).json({ error: 'Event not found' });
    }
    
    await AuditLog.log(
      'update',
      'event',
      req.user!.id,
      event._id,
      { title: event.title, changes: Object.keys(data) },
      req.ip,
      req.get('user-agent')
    );
    
    res.json(event);
  } catch (error: any) {
    if (error.code === 11000) {
      return res.status(400).json({ error: 'Slug already exists' });
    }
    res.status(400).json({ error: error.message });
  }
});

// ============================================
// Delete Event
// ============================================
router.delete('/:id', async (req: AuthRequest, res: Response) => {
  try {
    const event = await Event.findByIdAndDelete(req.params.id);
    
    if (!event) {
      return res.status(404).json({ error: 'Event not found' });
    }
    
    // Also delete all RSVPs
    await EventRsvp.deleteMany({ event_id: event._id });
    
    await AuditLog.log(
      'delete',
      'event',
      req.user!.id,
      event._id,
      { title: event.title },
      req.ip,
      req.get('user-agent')
    );
    
    res.json({ success: true, message: 'Event deleted successfully' });
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
});

// ============================================
// Cancel Event
// ============================================
router.post('/:id/cancel', async (req: AuthRequest, res: Response) => {
  try {
    const event = await Event.findByIdAndUpdate(
      req.params.id,
      { status: 'cancelled' },
      { new: true }
    );
    
    if (!event) {
      return res.status(404).json({ error: 'Event not found' });
    }
    
    // TODO: Send cancellation emails to all registered attendees
    
    await AuditLog.log(
      'cancel',
      'event',
      req.user!.id,
      event._id,
      { title: event.title },
      req.ip,
      req.get('user-agent')
    );
    
    res.json(event);
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
});

// ============================================
// Get Event Attendees
// ============================================
router.get('/:id/attendees', async (req: AuthRequest, res: Response) => {
  try {
    const page = parseInt(req.query.page as string) || 1;
    const pageSize = parseInt(req.query.pageSize as string) || 50;
    const status = req.query.status as string;
    
    const filter: any = { event_id: req.params.id };
    if (status && ['registered', 'cancelled', 'attended'].includes(status)) {
      filter.status = status;
    }
    
    const total = await EventRsvp.countDocuments(filter);
    
    const attendees = await EventRsvp.find(filter)
      .populate('user_id', 'firstName lastName email')
      .sort({ createdAt: -1 })
      .skip((page - 1) * pageSize)
      .limit(pageSize);
    
    res.json({
      attendees,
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
// Export Attendees as CSV (streaming)
// ============================================
router.get('/:id/attendees/export', async (req: AuthRequest, res: Response) => {
  try {
    const event = await Event.findById(req.params.id);
    if (!event) {
      return res.status(404).json({ error: 'Event not found' });
    }
    
    const cursor = EventRsvp.find({ event_id: req.params.id })
      .populate('user_id', 'firstName lastName email')
      .cursor();
    
    res.setHeader('Content-Type', 'text/csv');
    res.setHeader('Content-Disposition', `attachment; filename="event-${event.slug}-attendees.csv"`);
    
    // CSV header
    res.write('ID,Name,Email,Status,Registered At\n');
    
    // Stream rows
    for await (const rsvp of cursor) {
      const name = rsvp.user_id 
        ? `${(rsvp.user_id as any).firstName} ${(rsvp.user_id as any).lastName}`
        : 'External Guest';
      const email = rsvp.user_id ? (rsvp.user_id as any).email : rsvp.external_email;
      
      res.write(`${rsvp._id},"${name}","${email}",${rsvp.status},${rsvp.createdAt.toISOString()}\n`);
    }
    
    res.end();
    
    await AuditLog.log(
      'export_attendees',
      'event',
      req.user!.id,
      event._id,
      { title: event.title },
      req.ip,
      req.get('user-agent')
    );
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
});

// ============================================
// Mark Attendee as Attended
// ============================================
router.patch('/:eventId/attendees/:rsvpId/attended', async (req: AuthRequest, res: Response) => {
  try {
    const rsvp = await EventRsvp.findById(req.params.rsvpId);
    
    if (!rsvp) {
      return res.status(404).json({ error: 'RSVP not found' });
    }
    
    if (rsvp.event_id.toString() !== req.params.eventId) {
      return res.status(400).json({ error: 'RSVP does not belong to this event' });
    }
    
    rsvp.markAttended();
    await rsvp.save();
    
    res.json(rsvp);
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
});

// ============================================
// Bulk Mark as Attended
// ============================================
router.post('/:id/attendees/bulk-attended', async (req: AuthRequest, res: Response) => {
  try {
    const { rsvpIds } = z.object({ rsvpIds: z.array(z.string()) }).parse(req.body);
    
    const result = await EventRsvp.updateMany(
      { _id: { $in: rsvpIds }, event_id: req.params.id },
      { status: 'attended' }
    );
    
    res.json({ success: true, count: result.modifiedCount });
  } catch (error: any) {
    res.status(400).json({ error: error.message });
  }
});

export default router;
