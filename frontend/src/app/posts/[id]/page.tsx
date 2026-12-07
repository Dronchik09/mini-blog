import Image from 'next/image';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { fetchPostById } from '@/lib/api/posts';

export const dynamic = 'force-dynamic';

interface PostDetailPageProps {
  params: Promise<{ id: string }>;
}

export default async function PostDetailPage({ params }: PostDetailPageProps) {
  const { id } = await params;

  let post;
  try {
    post = await fetchPostById(id);
  } catch {
    notFound();
  }

  const formattedDate = new Intl.DateTimeFormat('uk-UA', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  }).format(new Date(post.createdAt));

  const paragraphs = post.content
    .split(/\n\s*\n/)
    .map((paragraph) => paragraph.trim())
    .filter(Boolean);

  return (
    <article className="mx-auto max-w-3xl">
      <div className="mb-6">
        <Link
          href="/"
          className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-muted transition-colors hover:text-accent"
        >
          &larr; Усі матеріали
        </Link>
      </div>

      <header className="border-b border-ink pb-6">
        <div className="flex flex-wrap items-center gap-3 font-mono text-xs uppercase tracking-widest text-muted">
          <span className="text-accent">Публікація</span>
          <span>&bull;</span>
          <span>{formattedDate}</span>
          <span>&bull;</span>
          <span className="text-ink">{post.author.name}</span>
        </div>

        <h1 className="mt-4 font-serif text-3xl font-black leading-tight tracking-tight text-ink sm:text-5xl">
          {post.title}
        </h1>

        <p className="mt-4 text-base leading-relaxed text-muted sm:text-lg">
          {post.excerpt}
        </p>
      </header>

      {post.imageUrl && (
        <div className="relative my-8 aspect-[16/9] w-full overflow-hidden border border-ink bg-card shadow-[6px_6px_0px_#141413]">
          <Image
            src={post.imageUrl}
            alt={post.title}
            fill
            priority
            sizes="(max-width: 768px) 100vw, 768px"
            className="object-cover"
          />
        </div>
      )}

      <div className="mt-8 space-y-5 text-base leading-relaxed text-ink sm:text-[17px] sm:leading-8">
        {paragraphs.map((paragraph, index) => (
          <p key={index} className="whitespace-pre-line">
            {paragraph}
          </p>
        ))}
      </div>

      <div className="mt-12 flex items-center justify-between border-t border-ink pt-6">
        <div className="font-mono text-xs text-muted">
          Автор: <span className="font-semibold text-ink">{post.author.name}</span>
        </div>
        <Link
          href="/"
          className="border border-ink bg-card px-4 py-2 font-mono text-xs font-semibold uppercase tracking-wider text-ink transition-all hover:bg-ink hover:text-card"
        >
          На головну
        </Link>
      </div>
    </article>
  );
}
