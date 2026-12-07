import type { NextFunction, Request, Response } from 'express';
import { createHttpError } from '../utils/httpError.js';
import { verifyAccessToken } from '../utils/jwt.js';

export const authMiddleware = (
  req: Request,
  _res: Response,
  next: NextFunction,
): void => {
  const authHeader = req.headers.authorization;
  if (!authHeader || !authHeader.startsWith('Bearer ')) {
    next(createHttpError(401, 'Необхідна авторизація'));
    return;
  }

  const token = authHeader.slice(7).trim();
  if (!token) {
    next(createHttpError(401, 'Необхідна авторизація'));
    return;
  }

  try {
    req.user = verifyAccessToken(token);
    next();
  } catch {
    next(createHttpError(401, 'Недійсний або прострочений токен'));
  }
};

export const requireAdmin = (
  req: Request,
  _res: Response,
  next: NextFunction,
): void => {
  if (!req.user) {
    next(createHttpError(401, 'Необхідна авторизація'));
    return;
  }

  if (req.user.role !== 'ADMIN') {
    next(createHttpError(403, 'Доступ дозволено лише адміністратору'));
    return;
  }

  next();
};
