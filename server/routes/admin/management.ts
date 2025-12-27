import { Router, Response } from 'express';
import { z } from 'zod';
import ManagementProfile from '../../models/ManagementProfile';
import AuditLog from '../../models/AuditLog';
import { authenticateToken, authorizeRoles, type AuthRequest } from '../../middleware/auth';

const router = Router();

// Validation schemas
const createProfileSchema = z.object({
  full_name: z.string().min(1).max(100),
  title: z.string().max(100).optional(),
  department: z.string().optional(),
  bio: z.string().max(2000).optional(),
  email: z.string().email().optional(),
  phone: z.string().optional(),
  profile_image_url: z.string().url().optional(),
  social: z.object({
    linkedin: z.string().url().optional(),
    twitter: z.string().url().optional(),
    facebook: z.string().url().optional(),
    website: z.string().url().optional()
  }).optional(),
  sort_order: z.number().int().default(0),
  visible: z.boolean().default(true)
});

const updateProfileSchema = createProfileSchema.partial();

const reorderSchema = z.object({
  profiles: z.array(z.object({
    id: z.string(),
    sort_order: z.number().int()
  }))
});

// Apply authentication and authorization
router.use(authenticateToken);
router.use(authorizeRoles('admin'));

// ============================================
// List Management Profiles
// ============================================
router.get('/', async (req: AuthRequest, res: Response) => {
  try {
    const page = parseInt(req.query.page as string) || 1;
    const pageSize = parseInt(req.query.pageSize as string) || 50;
    const department = req.query.department as string;
    const visible = req.query.visible as string;
    const search = req.query.search as string;

    const filter: any = {};
    
    if (department) {
      filter.department = department;
    }
    
    if (visible === 'true') {
      filter.visible = true;
    } else if (visible === 'false') {
      filter.visible = false;
    }
    
    if (search) {
      filter.$text = { $search: search };
    }

    const total = await ManagementProfile.countDocuments(filter);
    
    const items = await ManagementProfile.find(filter)
      .sort({ sort_order: 1, full_name: 1 })
      .skip((page - 1) * pageSize)
      .limit(pageSize);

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
// Get Single Profile
// ============================================
router.get('/:id', async (req: AuthRequest, res: Response) => {
  try {
    const profile = await ManagementProfile.findById(req.params.id);
    
    if (!profile) {
      return res.status(404).json({ error: 'Profile not found' });
    }
    
    res.json(profile);
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
});

// ============================================
// Create Profile
// ============================================
router.post('/', async (req: AuthRequest, res: Response) => {
  try {
    const data = createProfileSchema.parse(req.body);
    
    const profile = await ManagementProfile.create(data);
    
    await AuditLog.log(
      'create',
      'management_profile',
      req.user!.id,
      profile._id,
      { full_name: profile.full_name },
      req.ip,
      req.get('user-agent')
    );
    
    res.status(201).json(profile);
  } catch (error: any) {
    res.status(400).json({ error: error.message });
  }
});

// ============================================
// Update Profile
// ============================================
router.put('/:id', async (req: AuthRequest, res: Response) => {
  try {
    const data = updateProfileSchema.parse(req.body);
    
    const profile = await ManagementProfile.findByIdAndUpdate(
      req.params.id,
      data,
      { new: true, runValidators: true }
    );
    
    if (!profile) {
      return res.status(404).json({ error: 'Profile not found' });
    }
    
    await AuditLog.log(
      'update',
      'management_profile',
      req.user!.id,
      profile._id,
      { full_name: profile.full_name, changes: Object.keys(data) },
      req.ip,
      req.get('user-agent')
    );
    
    res.json(profile);
  } catch (error: any) {
    res.status(400).json({ error: error.message });
  }
});

// ============================================
// Delete Profile
// ============================================
router.delete('/:id', async (req: AuthRequest, res: Response) => {
  try {
    const profile = await ManagementProfile.findByIdAndDelete(req.params.id);
    
    if (!profile) {
      return res.status(404).json({ error: 'Profile not found' });
    }
    
    await AuditLog.log(
      'delete',
      'management_profile',
      req.user!.id,
      profile._id,
      { full_name: profile.full_name },
      req.ip,
      req.get('user-agent')
    );
    
    res.json({ success: true, message: 'Profile deleted successfully' });
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
});

// ============================================
// Toggle Visibility
// ============================================
router.patch('/:id/toggle-visibility', async (req: AuthRequest, res: Response) => {
  try {
    const profile = await ManagementProfile.findById(req.params.id);
    
    if (!profile) {
      return res.status(404).json({ error: 'Profile not found' });
    }
    
    profile.toggleVisibility();
    await profile.save();
    
    await AuditLog.log(
      'toggle_visibility',
      'management_profile',
      req.user!.id,
      profile._id,
      { full_name: profile.full_name, visible: profile.visible },
      req.ip,
      req.get('user-agent')
    );
    
    res.json(profile);
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
});

// ============================================
// Reorder Profiles (drag & drop)
// ============================================
router.post('/reorder', async (req: AuthRequest, res: Response) => {
  try {
    const { profiles } = reorderSchema.parse(req.body);
    
    // Update all profiles in bulk
    const bulkOps = profiles.map(({ id, sort_order }) => ({
      updateOne: {
        filter: { _id: id },
        update: { sort_order }
      }
    }));
    
    await ManagementProfile.bulkWrite(bulkOps);
    
    await AuditLog.log(
      'reorder',
      'management_profile',
      req.user!.id,
      undefined,
      { count: profiles.length },
      req.ip,
      req.get('user-agent')
    );
    
    res.json({ success: true, message: 'Profiles reordered successfully' });
  } catch (error: any) {
    res.status(400).json({ error: error.message });
  }
});

// ============================================
// Get Departments List (for filtering)
// ============================================
router.get('/meta/departments', async (req: AuthRequest, res: Response) => {
  try {
    const departments = await ManagementProfile.distinct('department');
    res.json(departments.filter(Boolean)); // Remove null/empty values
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
    
    const result = await ManagementProfile.deleteMany({ _id: { $in: ids } });
    
    await AuditLog.log(
      'bulk_delete',
      'management_profile',
      req.user!.id,
      undefined,
      { count: result.deletedCount, ids },
      req.ip,
      req.get('user-agent')
    );
    
    res.json({ success: true, count: result.deletedCount });
  } catch (error: any) {
    res.status(400).json({ error: error.message });
  }
});

router.post('/bulk/toggle-visibility', async (req: AuthRequest, res: Response) => {
  try {
    const { ids, visible } = z.object({
      ids: z.array(z.string()),
      visible: z.boolean()
    }).parse(req.body);
    
    const result = await ManagementProfile.updateMany(
      { _id: { $in: ids } },
      { visible }
    );
    
    await AuditLog.log(
      'bulk_toggle_visibility',
      'management_profile',
      req.user!.id,
      undefined,
      { count: result.modifiedCount, visible, ids },
      req.ip,
      req.get('user-agent')
    );
    
    res.json({ success: true, count: result.modifiedCount });
  } catch (error: any) {
    res.status(400).json({ error: error.message });
  }
});

export default router;
