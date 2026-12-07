import { LoginForm } from '@/components/AuthForm/LoginForm';

interface LoginPageProps {
  searchParams: Promise<{ next?: string }>;
}

export default async function LoginPage({ searchParams }: LoginPageProps) {
  const { next } = await searchParams;
  const redirectTo = next && next.startsWith('/') ? next : '/';

  return <LoginForm redirectTo={redirectTo} />;
}
