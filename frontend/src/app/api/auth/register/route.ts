import axios from 'axios';
import { cookies } from 'next/headers';
import { NextRequest, NextResponse } from 'next/server';
import { backendApi } from '@/lib/api/client';
import { AUTH_COOKIE_NAME } from '@/lib/auth/constants';

export async function POST(request: NextRequest) {
  const body = await request.json();

  try {
    const { data } = await backendApi.post('/auth/register', body);
    const cookieStore = await cookies();

    cookieStore.set(AUTH_COOKIE_NAME, data.token, {
      httpOnly: true,
      sameSite: 'lax',
      secure: process.env.NODE_ENV === 'production',
      path: '/',
      maxAge: 60 * 60 * 24 * 7,
    });

    return NextResponse.json({ user: data.user }, { status: 201 });
  } catch (error) {
    if (axios.isAxiosError(error) && error.response) {
      return NextResponse.json(error.response.data, {
        status: error.response.status,
      });
    }
    return NextResponse.json(
      { message: 'Something went wrong. Please try again.' },
      { status: 500 },
    );
  }
}
