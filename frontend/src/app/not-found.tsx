import Link from 'next/link';

export default function NotFound() {
  return (
    <section className="mx-auto max-w-xl border border-ink bg-card p-8 shadow-[6px_6px_0px_#141413] sm:p-10">
      <p className="font-mono text-xs uppercase tracking-widest text-accent">
        Помилка 404
      </p>
      <h1 className="mt-3 font-serif text-4xl font-black tracking-tight text-ink">
        Сторінку не знайдено
      </h1>
      <p className="mt-3 text-sm leading-relaxed text-muted">
        Можливо, матеріал було видалено або ви перейшли за невірним посиланням.
      </p>
      <div className="mt-6">
        <Link
          href="/"
          className="inline-block border border-ink bg-ink px-5 py-2.5 text-xs font-semibold uppercase tracking-wider text-card transition-all hover:bg-accent"
        >
          Повернутися на головну
        </Link>
      </div>
    </section>
  );
}
