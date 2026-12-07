import type { NextFunction, Request, Response } from 'express';
import { isHttpError } from '../utils/httpError';

export const notFoundHandler = (req: Request, res: Response): void => {
  res.status(404).json({
    message: `Route ${req.method} ${req.originalUrl} not found`,
  });
};

export const errorHandler = (
  err: unknown,
  _req: Request,
  res: Response,
  _next: NextFunction,
): void => {
  if (isHttpError(err)) {
    res.status(err.statusCode).json({
      message: err.message,
      ...(err.details ? { errors: err.details } : {}),
    });
    return;
  }

  console.error('[Server] Unexpected error:', err);
  res.status(500).json({
    message: 'Internal server error',
  });
};
