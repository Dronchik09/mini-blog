export const AUTH_COOKIE_NAME = 'mini_blog_token';

export const BACKEND_API_URL =
  process.env.BACKEND_API_URL ??
  process.env.NEXT_PUBLIC_API_URL ??
  'http://localhost:5000/api';
