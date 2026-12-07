import axios from 'axios';
import { cookies } from 'next/headers';
import { NextRequest, NextResponse } from 'next/server';
import { backendApi } from '@/lib/api/client';
import { AUTH_COOKIE_NAME } from '@/lib/auth/constants';

export async function GET(request: NextRequest) {
  const cookieStore = await cookies();
  const token = cookieStore.get(AUTH_COOKIE_NAME)?.value;

  if (!token) {
    return NextResponse.json({ message: 'Не авторизовано' }, { status: 401 });
  }

  try {
    const search = request.nextUrl.searchParams.get('search') ?? '';
    const page = request.nextUrl.searchParams.get('page') ?? '1';
    const limit = request.nextUrl.searchParams.get('limit') ?? '20';

    const { data } = await backendApi.get('/posts/admin/all', {
      params: { search, page, limit },
      headers: { Authorization: `Bearer ${token}` },
    });

    return NextResponse.json(data);
  } catch (error) {
    if (axios.isAxiosError(error) && error.response) {
      return NextResponse.json(error.response.data, {
        status: error.response.status,
      });
    }
    return NextResponse.json(
      { message: 'Не вдалося завантажити пости' },
      { status: 500 },
    );
  }
}

export async function POST(request: NextRequest) {
  const cookieStore = await cookies();
  const token = cookieStore.get(AUTH_COOKIE_NAME)?.value;

  if (!token) {
    return NextResponse.json({ message: 'Не авторизовано' }, { status: 401 });
  }

  try {
    const body = await request.json();
    const { data } = await backendApi.post('/posts', body, {
      headers: { Authorization: `Bearer ${token}` },
    });

    return NextResponse.json(data, { status: 201 });
  } catch (error) {
    if (axios.isAxiosError(error) && error.response) {
      return NextResponse.json(error.response.data, {
        status: error.response.status,
      });
    }
    return NextResponse.json(
      { message: 'Не вдалося створити пост' },
      { status: 500 },
    );
  }
}
