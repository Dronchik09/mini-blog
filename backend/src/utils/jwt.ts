import jwt, { type SignOptions } from 'jsonwebtoken';
import { env } from '../config/env.js';
import type { AuthUserPayload } from '../types/express.js';

export const signAccessToken = (payload: AuthUserPayload): string => {
  const options: SignOptions = {
    expiresIn: env.jwtExpiresIn as SignOptions['expiresIn'],
  };
  return jwt.sign(payload, env.jwtSecret, options);
};

export const verifyAccessToken = (token: string): AuthUserPayload => {
  return jwt.verify(token, env.jwtSecret) as AuthUserPayload;
};
