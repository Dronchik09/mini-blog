import Link from 'next/link';
import { redirect } from 'next/navigation';
import { AdminDashboard } from '@/components/AdminDashboard/AdminDashboard.client';
import { getServerUser } from '@/lib/auth/serverSession';

export const dynamic = 'force-dynamic';

export default async function AdminPage() {
  const user = await getServerUser();

  if (!user) {
    redirect('/login?next=/admin');
  }

  if (user.role !== 'ADMIN') {
    return (
      <section className="mx-auto max-w-xl border border-ink bg-card p-8 shadow-[6px_6px_0px_#141413]">
        <p className="font-mono text-xs uppercase tracking-widest text-accent">
          Доступ обмежено (403)
        </p>
        <h1 className="mt-2 font-serif text-3xl font-black text-ink">
          Тільки для адміністратора
        </h1>
        <p className="mt-2 text-sm text-muted">
          Ваш акаунт має роль <strong>{user.role}</strong>. Керувати постами може
          лише адміністратор.
        </p>
        <div className="mt-6">
          <Link
            href="/"
            className="inline-block border border-ink bg-ink px-5 py-2 font-mono text-xs font-semibold uppercase tracking-wider text-card hover:bg-accent"
          >
            На головну
          </Link>
        </div>
      </section>
    );
  }

  return <AdminDashboard />;
}
