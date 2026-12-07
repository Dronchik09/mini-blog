'use client';

import Link from 'next/link';
import { ErrorMessage, Field, Form, Formik } from 'formik';
import * as Yup from 'yup';
import { useRegisterMutation } from '@/hooks/useAuth';

const registerSchema = Yup.object({
  name: Yup.string()
    .trim()
    .min(2, 'Ім’я має містити щонайменше 2 символи')
    .max(80, 'Ім’я не може перевищувати 80 символів')
    .required('Ім’я обов’язкове'),
  email: Yup.string()
    .trim()
    .email('Некоректний формат email')
    .required('Email обов’язковий'),
  password: Yup.string()
    .min(6, 'Пароль має містити щонайменше 6 символів')
    .max(100, 'Пароль не може перевищувати 100 символів')
    .required('Пароль обов’язковий'),
});

export function RegisterForm() {
  const registerMutation = useRegisterMutation();

  return (
    <div className="mx-auto max-w-md border border-ink bg-card p-7 shadow-[6px_6px_0px_#141413] sm:p-8">
      <div className="border-b border-subtle pb-4">
        <p className="font-mono text-[11px] uppercase tracking-widest text-accent">
          Новий читач
        </p>
        <h1 className="mt-1 font-serif text-3xl font-black tracking-tight text-ink">
          Реєстрація
        </h1>
      </div>

      <Formik
        initialValues={{ name: '', email: '', password: '' }}
        validationSchema={registerSchema}
        onSubmit={(values) => {
          registerMutation.mutate(values);
        }}
      >
        {({ isSubmitting }) => (
          <Form className="mt-6 space-y-4">
            <div>
              <label
                htmlFor="name"
                className="block font-mono text-xs uppercase tracking-wider text-ink"
              >
                Ім’я
              </label>
              <Field
                id="name"
                name="name"
                type="text"
                placeholder="Олександр Довженко"
                className="mt-1.5 w-full border border-ink bg-paper px-3.5 py-2.5 text-sm text-ink outline-none transition-colors focus:border-accent"
              />
              <ErrorMessage
                name="name"
                component="p"
                className="mt-1 text-xs text-accent"
              />
            </div>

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
                placeholder="you@example.com"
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
                placeholder="Мінімум 6 символів"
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
              disabled={registerMutation.isPending || isSubmitting}
              className="w-full cursor-pointer border border-ink bg-accent py-2.5 text-xs font-semibold uppercase tracking-widest text-card transition-all hover:bg-accent-hover disabled:opacity-60"
            >
              {registerMutation.isPending ? 'Створення...' : 'Створити акаунт'}
            </button>
          </Form>
        )}
      </Formik>

      <p className="mt-5 text-center text-xs text-muted">
        Вже зареєстровані?{' '}
        <Link
          href="/login"
          className="font-semibold text-ink underline decoration-accent decoration-2 underline-offset-4 hover:text-accent"
        >
          Увійти
        </Link>
      </p>
    </div>
  );
}
