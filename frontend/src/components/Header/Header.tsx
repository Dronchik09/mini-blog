'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useLogoutMutation } from '@/hooks/useAuth';
import { useAuthStore } from '@/lib/store/authStore';
import type { User } from '@/types/blog';

interface HeaderProps {
  initialUser: User | null;
}

export function Header({ initialUser }: HeaderProps) {
  const pathname = usePathname();
  const storeUser = useAuthStore((state) => state.user);
  const user = storeUser ?? initialUser;
  const logoutMutation = useLogoutMutation();

  return (
    <header className="border-b border-ink bg-card">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-4 sm:px-6">
        <div className="flex items-center gap-8">
          <Link
            href="/"
            className="font-serif text-2xl font-black tracking-tight text-ink sm:text-3xl"
          >
            ШПАЛЬТА<span className="text-accent">.</span>
          </Link>

          <nav className="hidden items-center gap-6 text-sm font-medium sm:flex">
            <Link
              href="/"
              className={`transition-colors hover:text-accent ${
                pathname === '/' ? 'text-ink underline decoration-accent decoration-2 underline-offset-4' : 'text-muted'
              }`}
            >
              Усі матеріали
            </Link>
            {user?.role === 'ADMIN' && (
              <Link
                href="/admin"
                className={`transition-colors hover:text-accent ${
                  pathname.startsWith('/admin')
                    ? 'text-ink underline decoration-accent decoration-2 underline-offset-4'
                    : 'text-muted'
                }`}
              >
                Редакція
              </Link>
            )}
          </nav>
        </div>

        <div className="flex items-center gap-3">
          {user ? (
            <>
              <div className="hidden items-center gap-2 border border-subtle bg-paper px-3 py-1.5 text-xs sm:flex">
                <span className="font-medium text-ink">{user.name}</span>
                <span className="border border-ink bg-ink px-1.5 py-0.5 font-mono text-[10px] uppercase tracking-wider text-card">
                  {user.role}
                </span>
              </div>

              {user.role === 'ADMIN' && (
                <Link
                  href="/admin"
                  className="border border-ink bg-paper px-3 py-1.5 text-xs font-semibold uppercase tracking-wider text-ink transition-colors hover:bg-ink hover:text-card sm:hidden"
                >
                  Редакція
                </Link>
              )}

              <button
                type="button"
                onClick={() => logoutMutation.mutate()}
                disabled={logoutMutation.isPending}
                className="cursor-pointer border border-ink bg-card px-3.5 py-1.5 text-xs font-semibold uppercase tracking-wider text-ink transition-all hover:-translate-x-0.5 hover:-translate-y-0.5 hover:shadow-[3px_3px_0px_#141413] disabled:opacity-50"
              >
                {logoutMutation.isPending ? 'Вихід...' : 'Вийти'}
              </button>
            </>
          ) : (
            <>
              <Link
                href="/login"
                className="px-3 py-1.5 text-xs font-semibold uppercase tracking-wider text-ink transition-colors hover:text-accent"
              >
                Увійти
              </Link>
              <Link
                href="/register"
                className="border border-ink bg-accent px-4 py-1.5 text-xs font-semibold uppercase tracking-wider text-card shadow-[3px_3px_0px_#141413] transition-all hover:bg-accent-hover"
              >
                Реєстрація
              </Link>
            </>
          )}
        </div>
      </div>
    </header>
  );
}
