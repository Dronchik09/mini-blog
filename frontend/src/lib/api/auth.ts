import type { User } from '@/types/blog';
import { api } from './client';

export interface LoginPayload {
  email: string;
  password: string;
}

export interface RegisterPayload {
  name: string;
  email: string;
  password: string;
}

export const loginRequest = async (payload: LoginPayload): Promise<User> => {
  const { data } = await api.post<{ user: User }>('/auth/login', payload);
  return data.user;
};

export const registerRequest = async (payload: RegisterPayload): Promise<User> => {
  const { data } = await api.post<{ user: User }>('/auth/register', payload);
  return data.user;
};

export const logoutRequest = async (): Promise<void> => {
  await api.post('/auth/logout');
};
