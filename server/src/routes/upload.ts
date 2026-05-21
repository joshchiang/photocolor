import { Router } from 'express';

const router = Router();

// POST /api/upload - Handle RAW file upload
router.post('/', (_req, res) => {
  res.status(501).json({
    success: false,
    error: {
      code: 'NOT_IMPLEMENTED',
      message: 'Upload endpoint not yet implemented',
    },
  });
});

export default router;
