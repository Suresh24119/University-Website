import { Router, Response, Request } from 'express';
import ManagementProfile from '../../models/ManagementProfile';

const router = Router();

// ============================================
// Get Visible Management Profiles (public)
// ============================================
router.get('/', async (req: Request, res: Response) => {
  try {
    const department = req.query.department as string;
    const search = req.query.search as string;

    const filter: any = { visible: true };
    
    if (department) {
      filter.department = department;
    }
    
    if (search) {
      filter.$text = { $search: search };
    }

    const profiles = await ManagementProfile.find(filter)
      .sort({ sort_order: 1, full_name: 1 })
      .lean();

    res.json(profiles);
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
});

// ============================================
// Get Single Profile by ID (public)
// ============================================
router.get('/:id', async (req: Request, res: Response) => {
  try {
    const profile = await ManagementProfile.findOne({
      _id: req.params.id,
      visible: true
    });
    
    if (!profile) {
      return res.status(404).json({ error: 'Profile not found' });
    }
    
    res.json(profile);
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
});

// ============================================
// Get Departments List (public)
// ============================================
router.get('/meta/departments', async (req: Request, res: Response) => {
  try {
    const departments = await ManagementProfile.distinct('department', { visible: true });
    res.json(departments.filter(Boolean).sort());
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
});

export default router;
