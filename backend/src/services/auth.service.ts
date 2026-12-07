import bcrypt from 'bcryptjs';
import { prisma } from '../lib/prisma.js';
import { createHttpError } from '../utils/httpError.js';
import { signAccessToken } from '../utils/jwt.js';
import type { LoginInput, RegisterInput } from '../utils/auth.validation.js';

const userSelect = {
  id: true,
  name: true,
  email: true,
  role: true,
  createdAt: true,
} as const;

export const registerUser = async (input: RegisterInput) => {
  const existing = await prisma.user.findUnique({
    where: { email: input.email },
    select: { id: true },
  });

  if (existing) {
    throw createHttpError(409, 'Користувач із таким email вже існує');
  }

  const passwordHash = await bcrypt.hash(input.password, 10);

  const user = await prisma.user.create({
    data: {
      name: input.name,
      email: input.email,
      passwordHash,
    },
    select: userSelect,
  });

  const token = signAccessToken({ userId: user.id, role: user.role });

  return { user, token };
};

export const loginUser = async (input: LoginInput) => {
  const user = await prisma.user.findUnique({
    where: { email: input.email },
    select: {
      ...userSelect,
      passwordHash: true,
    },
  });

  if (!user) {
    throw createHttpError(401, 'Невірний email або пароль');
  }

  const isPasswordValid = await bcrypt.compare(input.password, user.passwordHash);
  if (!isPasswordValid) {
    throw createHttpError(401, 'Невірний email або пароль');
  }

  const token = signAccessToken({ userId: user.id, role: user.role });
  const { passwordHash: _, ...safeUser } = user;

  return { user: safeUser, token };
};

export const getCurrentUser = async (userId: string) => {
  const user = await prisma.user.findUnique({
    where: { id: userId },
    select: userSelect,
  });

  if (!user) {
    throw createHttpError(404, 'Користувача не знайдено');
  }

  return user;
};
