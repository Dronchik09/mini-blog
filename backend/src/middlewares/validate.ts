import type { NextFunction, Request, Response } from 'express';
import { ValidationError, type AnyObjectSchema } from 'yup';
import { createHttpError } from '../utils/httpError.js';

export const validateBody = (schema: AnyObjectSchema) => {
  return async (req: Request, _res: Response, next: NextFunction): Promise<void> => {
    try {
      req.body = await schema.validate(req.body, {
        abortEarly: false,
        stripUnknown: true,
      });
      next();
    } catch (error) {
      if (error instanceof ValidationError) {
        const details: Record<string, string> = {};
        for (const err of error.inner) {
          if (err.path && !details[err.path]) {
            details[err.path] = err.message;
          }
        }
        next(createHttpError(400, 'Помилка валідації даних', details));
        return;
      }
      next(error);
    }
  };
};
