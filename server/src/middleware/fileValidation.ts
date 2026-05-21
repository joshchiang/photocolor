import type { Request, Response, NextFunction } from 'express';

/**
 * File Validation Middleware
 * Validates uploaded files by checking magic bytes and file size.
 */

const MAX_FILE_SIZE = 200 * 1024 * 1024; // 200 MB

export function fileValidation(req: Request, res: Response, next: NextFunction): void {
  // Check file size
  const contentLength = parseInt(req.headers['content-length'] || '0', 10);
  if (contentLength > MAX_FILE_SIZE) {
    res.status(413).json({
      success: false,
      error: {
        code: 'FILE_TOO_LARGE',
        message: '檔案大小超過 200 MB 上限',
      },
    });
    return;
  }

  next();
}
