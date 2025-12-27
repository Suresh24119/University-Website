import { Router, Response } from 'express';
import { z } from 'zod';
import AuditLog from '../../models/AuditLog';
import { authenticateToken, authorizeRoles, type AuthRequest } from '../../middleware/auth';

const router = Router();

// Apply authentication and authorization
router.use(authenticateToken);
router.use(authorizeRoles('admin'));

// ============================================
// List Audit Logs (with filtering)
// ============================================
router.get('/', async (req: AuthRequest, res: Response) => {
  try {
    const page = parseInt(req.query.page as string) || 1;
    const pageSize = parseInt(req.query.pageSize as string) || 50;
    const action = req.query.action as string;
    const resourceType = req.query.resourceType as string;
    const actorId = req.query.actorId as string;
    const startDate = req.query.startDate as string;
    const endDate = req.query.endDate as string;

    const filter: any = {};
    
    if (action) {
      filter.action = action;
    }
    
    if (resourceType) {
      filter.resource_type = resourceType;
    }
    
    if (actorId) {
      filter.actor_id = actorId;
    }
    
    // Date range filter
    if (startDate || endDate) {
      filter.createdAt = {};
      if (startDate) {
        filter.createdAt.$gte = new Date(startDate);
      }
      if (endDate) {
        filter.createdAt.$lte = new Date(endDate);
      }
    }

    const total = await AuditLog.countDocuments(filter);
    
    const logs = await AuditLog.find(filter)
      .populate('actor_id', 'firstName lastName email role')
      .sort({ createdAt: -1 })
      .skip((page - 1) * pageSize)
      .limit(pageSize);

    res.json({
      logs,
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
// Get Single Audit Log
// ============================================
router.get('/:id', async (req: AuthRequest, res: Response) => {
  try {
    const log = await AuditLog.findById(req.params.id)
      .populate('actor_id', 'firstName lastName email role');
    
    if (!log) {
      return res.status(404).json({ error: 'Audit log not found' });
    }
    
    res.json(log);
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
});

// ============================================
// Get Audit Logs for Specific Resource
// ============================================
router.get('/resource/:resourceType/:resourceId', async (req: AuthRequest, res: Response) => {
  try {
    const { resourceType, resourceId } = req.params;
    
    const logs = await AuditLog.find({
      resource_type: resourceType,
      resource_id: resourceId
    })
      .populate('actor_id', 'firstName lastName email role')
      .sort({ createdAt: -1 })
      .limit(100);
    
    res.json(logs);
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
});

// ============================================
// Get Audit Statistics
// ============================================
router.get('/stats/summary', async (req: AuthRequest, res: Response) => {
  try {
    const days = parseInt(req.query.days as string) || 30;
    const startDate = new Date();
    startDate.setDate(startDate.getDate() - days);
    
    // Total actions
    const totalActions = await AuditLog.countDocuments({
      createdAt: { $gte: startDate }
    });
    
    // Actions by type
    const actionsByType = await AuditLog.aggregate([
      { $match: { createdAt: { $gte: startDate } } },
      { $group: { _id: '$action', count: { $sum: 1 } } },
      { $sort: { count: -1 } }
    ]);
    
    // Actions by resource type
    const actionsByResource = await AuditLog.aggregate([
      { $match: { createdAt: { $gte: startDate } } },
      { $group: { _id: '$resource_type', count: { $sum: 1 } } },
      { $sort: { count: -1 } }
    ]);
    
    // Top actors
    const topActors = await AuditLog.aggregate([
      { $match: { createdAt: { $gte: startDate } } },
      { $group: { _id: '$actor_id', count: { $sum: 1 } } },
      { $sort: { count: -1 } },
      { $limit: 10 }
    ]);
    
    // Populate actor details
    const populatedActors = await Promise.all(
      topActors.map(async (actor: any) => {
        const User = (await import('../../models/User')).default;
        const user = await User.findById(actor._id).select('firstName lastName email');
        return {
          user,
          count: actor.count
        };
      })
    );
    
    // Actions over time (daily)
    const actionsOverTime = await AuditLog.aggregate([
      { $match: { createdAt: { $gte: startDate } } },
      {
        $group: {
          _id: {
            $dateToString: { format: '%Y-%m-%d', date: '$createdAt' }
          },
          count: { $sum: 1 }
        }
      },
      { $sort: { _id: 1 } }
    ]);
    
    res.json({
      period: { days, startDate },
      totalActions,
      actionsByType,
      actionsByResource,
      topActors: populatedActors,
      actionsOverTime
    });
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
});

// ============================================
// Export Audit Logs as CSV
// ============================================
router.get('/export/csv', async (req: AuthRequest, res: Response) => {
  try {
    const startDate = req.query.startDate as string;
    const endDate = req.query.endDate as string;
    
    const filter: any = {};
    if (startDate || endDate) {
      filter.createdAt = {};
      if (startDate) filter.createdAt.$gte = new Date(startDate);
      if (endDate) filter.createdAt.$lte = new Date(endDate);
    }
    
    const cursor = AuditLog.find(filter)
      .populate('actor_id', 'firstName lastName email')
      .sort({ createdAt: -1 })
      .cursor();
    
    res.setHeader('Content-Type', 'text/csv');
    res.setHeader('Content-Disposition', 'attachment; filename="audit-logs.csv"');
    
    // CSV header
    res.write('Timestamp,Actor,Action,Resource Type,Resource ID,IP Address,Details\n');
    
    // Stream rows
    for await (const log of cursor) {
      const actor = log.actor_id 
        ? `${(log.actor_id as any).firstName} ${(log.actor_id as any).lastName} (${(log.actor_id as any).email})`
        : 'System';
      const details = JSON.stringify(log.details || {}).replace(/"/g, '""');
      
      res.write(
        `${log.createdAt.toISOString()},"${actor}",${log.action},${log.resource_type},${log.resource_id || ''},${log.ip_address || ''},"${details}"\n`
      );
    }
    
    res.end();
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
});

// ============================================
// Get Available Actions (for filtering)
// ============================================
router.get('/meta/actions', async (req: AuthRequest, res: Response) => {
  try {
    const actions = await AuditLog.distinct('action');
    res.json(actions.sort());
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
});

// ============================================
// Get Available Resource Types (for filtering)
// ============================================
router.get('/meta/resource-types', async (req: AuthRequest, res: Response) => {
  try {
    const resourceTypes = await AuditLog.distinct('resource_type');
    res.json(resourceTypes.sort());
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
});

export default router;
