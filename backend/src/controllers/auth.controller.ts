import type { NextFunction, Request, Response } from 'express';
import {
  getCurrentUser,
  loginUser,
  registerUser,
} from '../services/auth.service.js';
import type { LoginInput, RegisterInput } from '../utils/auth.validation.js';

export const register = async (
  req: Request,
  res: Response,
  next: NextFunction,
): Promise<void> => {
  try {
    const result = await registerUser(req.body as RegisterInput);
    res.status(201).json(result);
  } catch (error) {
    next(error);
  }
};

export const login = async (
  req: Request,
  res: Response,
  next: NextFunction,
): Promise<void> => {
  try {
    const result = await loginUser(req.body as LoginInput);
    res.status(200).json(result);
  } catch (error) {
    next(error);
  }
};

export const me = async (
  req: Request,
  res: Response,
  next: NextFunction,
): Promise<void> => {
  try {
    const user = await getCurrentUser(req.user!.userId);
    res.status(200).json({ user });
  } catch (error) {
    next(error);
  }
};
