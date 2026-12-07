import axios from 'axios';
import { cookies } from 'next/headers';
import { NextResponse } from 'next/server';
import { backendApi } from '@/lib/api/client';
import { AUTH_COOKIE_NAME } from '@/lib/auth/constants';

export async function GET() {
  const cookieStore = await cookies();
  const token = cookieStore.get(AUTH_COOKIE_NAME)?.value;

  if (!token) {
    return NextResponse.json({ message: 'Не авторизовано' }, { status: 401 });
  }

  try {
    const { data } = await backendApi.get('/auth/me', {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });
    return NextResponse.json(data);
  } catch (error) {
    if (axios.isAxiosError(error) && error.response) {
      return NextResponse.json(error.response.data, {
        status: error.response.status,
      });
    }
    return NextResponse.json(
      { message: 'Не вдалося отримати дані користувача' },
      { status: 500 },
    );
  }
}
