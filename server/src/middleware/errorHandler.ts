import type { Request, Response, NextFunction } from 'express';

/**
 * Global Error Handling Middleware
 * Catches unhandled errors and returns a consistent error response format.
 */

export interface AppError extends Error {
  statusCode?: number;
  code?: string;
}

export function errorHandler(
  err: AppError,
  _req: Request,
  res: Response,
  _next: NextFunction,
): void {
  const statusCode = err.statusCode || 500;
  const code = err.code || 'INTERNAL_ERROR';

  console.error(`[Error] ${code}: ${err.message}`, err.stack);

  res.status(statusCode).json({
    success: false,
    error: {
      code,
      message: err.message || 'An unexpected error occurred',
    },
  });
}
