'use client';

import Link from 'next/link';
import { ErrorMessage, Field, Form, Formik } from 'formik';
import * as Yup from 'yup';
import { useLoginMutation } from '@/hooks/useAuth';

const loginSchema = Yup.object({
  email: Yup.string()
    .trim()
    .email('Некоректний формат email')
    .required('Email обов’язковий'),
  password: Yup.string().required('Пароль обов’язковий'),
});

interface LoginFormProps {
  redirectTo?: string;
}

export function LoginForm({ redirectTo = '/' }: LoginFormProps) {
  const loginMutation = useLoginMutation(redirectTo);

  return (
    <div className="mx-auto max-w-md border border-ink bg-card p-7 shadow-[6px_6px_0px_#141413] sm:p-8">
      <div className="border-b border-subtle pb-4">
        <p className="font-mono text-[11px] uppercase tracking-widest text-accent">
          Авторизація
        </p>
        <h1 className="mt-1 font-serif text-3xl font-black tracking-tight text-ink">
          Вхід у Шпальту
        </h1>
      </div>

      <Formik
        initialValues={{ email: '', password: '' }}
        validationSchema={loginSchema}
        onSubmit={(values) => {
          loginMutation.mutate(values);
        }}
      >
        {({ isSubmitting }) => (
          <Form className="mt-6 space-y-4">
            <div>
              <label
                htmlFor="email"
                className="block font-mono text-xs uppercase tracking-wider text-ink"
              >
                Email
              </label>
              <Field
                id="email"
                name="email"
                type="email"
                placeholder="admin@miniblog.dev"
                className="mt-1.5 w-full border border-ink bg-paper px-3.5 py-2.5 text-sm text-ink outline-none transition-colors focus:border-accent"
              />
              <ErrorMessage
                name="email"
                component="p"
                className="mt-1 text-xs text-accent"
              />
            </div>

            <div>
              <label
                htmlFor="password"
                className="block font-mono text-xs uppercase tracking-wider text-ink"
              >
                Пароль
              </label>
              <Field
                id="password"
                name="password"
                type="password"
                placeholder="••••••••"
                className="mt-1.5 w-full border border-ink bg-paper px-3.5 py-2.5 text-sm text-ink outline-none transition-colors focus:border-accent"
              />
              <ErrorMessage
                name="password"
                component="p"
                className="mt-1 text-xs text-accent"
              />
            </div>

            <button
              type="submit"
              disabled={loginMutation.isPending || isSubmitting}
              className="w-full cursor-pointer border border-ink bg-ink py-2.5 text-xs font-semibold uppercase tracking-widest text-card transition-all hover:bg-accent disabled:opacity-60"
            >
              {loginMutation.isPending ? 'Вхід...' : 'Увійти'}
            </button>
          </Form>
        )}
      </Formik>

      <div className="mt-5 border-t border-subtle pt-4 text-xs text-muted">
        <p className="font-mono text-[11px] uppercase tracking-wider text-ink">
          Тестові доступи:
        </p>
        <p className="mt-1">
          Admin: <code className="text-ink">admin@miniblog.dev</code> /{' '}
          <code className="text-ink">Admin123!</code>
        </p>
        <p>
          User: <code className="text-ink">user@miniblog.dev</code> /{' '}
          <code className="text-ink">User123!</code>
        </p>
      </div>

      <p className="mt-5 text-center text-xs text-muted">
        Ще не маєте акаунту?{' '}
        <Link
          href="/register"
          className="font-semibold text-ink underline decoration-accent decoration-2 underline-offset-4 hover:text-accent"
        >
          Зареєструватися
        </Link>
      </p>
    </div>
  );
}
