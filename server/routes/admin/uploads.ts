import { Router, Response } from 'express';
import { z } from 'zod';
import { authenticateToken, authorizeRoles, type AuthRequest } from '../../middleware/auth';
import {
  generateUploadUrl,
  validateFile,
  deleteFile,
  extractKeyFromUrl,
  isS3Configured,
} from '../../services/s3Upload';

const router = Router();

// Apply authentication and authorization
router.use(authenticateToken);
router.use(authorizeRoles('admin', 'faculty'));

// Validation schema
const uploadRequestSchema = z.object({
  filename: z.string().min(1).max(255),
  contentType: z.string(),
  fileSize: z.number().positive(),
  folder: z.enum(['news', 'events', 'profiles', 'uploads', 'library']).optional(),
});

// ============================================
// Get Pre-signed Upload URL
// ============================================
router.post('/signed-url', async (req: AuthRequest, res: Response) => {
  try {
    // Check if S3 is configured
    if (!isS3Configured()) {
      return res.status(503).json({
        error: 'File upload service not configured',
        message: 'S3 credentials are missing. Please configure AWS_ACCESS_KEY_ID, AWS_SECRET_ACCESS_KEY, and S3_BUCKET_NAME',
      });
    }

    const { filename, contentType, fileSize, folder } = uploadRequestSchema.parse(req.body);

    // Validate file
    const validation = validateFile(contentType, fileSize);
    if (!validation.valid) {
      return res.status(400).json({ error: validation.error });
    }

    // Generate signed URL
    const uploadData = await generateUploadUrl(filename, contentType, folder);

    res.json({
      success: true,
      ...uploadData,
    });
  } catch (error: any) {
    console.error('Error generating upload URL:', error);
    res.status(400).json({ error: error.message });
  }
});

// ============================================
// Delete Uploaded File
// ============================================
router.delete('/file', async (req: AuthRequest, res: Response) => {
  try {
    if (!isS3Configured()) {
      return res.status(503).json({ error: 'File upload service not configured' });
    }

    const { url } = z.object({ url: z.string().url() }).parse(req.body);

    const key = extractKeyFromUrl(url);
    if (!key) {
      return res.status(400).json({ error: 'Invalid file URL' });
    }

    await deleteFile(key);

    res.json({ success: true, message: 'File deleted successfully' });
  } catch (error: any) {
    console.error('Error deleting file:', error);
    res.status(500).json({ error: error.message });
  }
});

// ============================================
// Check S3 Configuration Status
// ============================================
router.get('/status', async (req: AuthRequest, res: Response) => {
  res.json({
    configured: isS3Configured(),
    maxFileSize: 10 * 1024 * 1024, // 10MB
    allowedTypes: [
      'image/jpeg',
      'image/png',
      'image/gif',
      'image/webp',
      'application/pdf',
      'video/mp4',
      'video/webm',
    ],
  });
});

export default router;
