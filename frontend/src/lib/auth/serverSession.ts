import { cookies } from 'next/headers';
import { backendApi } from '@/lib/api/client';
import type { User } from '@/types/blog';
import { AUTH_COOKIE_NAME } from './constants';

export const getServerUser = async (): Promise<User | null> => {
  const cookieStore = await cookies();
  const token = cookieStore.get(AUTH_COOKIE_NAME)?.value;

  if (!token) {
    return null;
  }

  try {
    const { data } = await backendApi.get<{ user?: User }>('/auth/me', {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });
    return data.user ?? null;
  } catch {
    return null;
  }
};
