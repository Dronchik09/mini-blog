import Image from 'next/image';
import Link from 'next/link';
import type { Post } from '@/types/blog';

interface PostCardProps {
  post: Post;
  index: number;
  featured?: boolean;
}

export function PostCard({ post, index, featured = false }: PostCardProps) {
  const formattedDate = new Intl.DateTimeFormat('uk-UA', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
  }).format(new Date(post.createdAt));

  const issueNumber = String(index + 1).padStart(2, '0');

  return (
    <article
      className={`group flex flex-col border border-ink bg-card transition-all hover:-translate-x-0.5 hover:-translate-y-0.5 hover:shadow-[5px_5px_0px_#141413] ${
        featured ? 'md:col-span-2 lg:col-span-3 lg:grid lg:grid-cols-12' : ''
      }`}
    >
      <Link
        href={`/posts/${post.id}`}
        className={`relative block overflow-hidden border-b border-ink bg-paper ${
          featured
            ? 'aspect-[16/10] lg:col-span-7 lg:aspect-auto lg:min-h-[340px] lg:border-b-0 lg:border-r'
            : 'aspect-[16/10]'
        }`}
      >
        {post.imageUrl ? (
          <Image
            src={post.imageUrl}
            alt={post.title}
            fill
            sizes={
              featured
                ? '(max-width: 1024px) 100vw, 60vw'
                : '(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw'
            }
            className="object-cover transition-transform duration-300 group-hover:scale-[1.03]"
          />
        ) : (
          <div className="flex h-full w-full items-center justify-center bg-paper p-6">
            <span className="font-serif text-3xl font-black text-subtle">
              ШПАЛЬТА.
            </span>
          </div>
        )}
      </Link>

      <div
        className={`flex flex-1 flex-col justify-between p-5 sm:p-6 ${
          featured ? 'lg:col-span-5 lg:p-8' : ''
        }`}
      >
        <div>
          <div className="flex items-center justify-between gap-2 font-mono text-[11px] uppercase tracking-widest text-muted">
            <span className="text-accent">№ {issueNumber}</span>
            <span>{formattedDate}</span>
          </div>

          <h2
            className={`mt-3 font-serif font-bold leading-snug tracking-tight text-ink transition-colors group-hover:text-accent ${
              featured ? 'text-2xl sm:text-3xl' : 'text-xl'
            }`}
          >
            <Link href={`/posts/${post.id}`}>{post.title}</Link>
          </h2>

          <p className="mt-3 text-sm leading-relaxed text-muted">
            {post.excerpt}
          </p>
        </div>

        <div className="mt-6 flex items-center justify-between border-t border-subtle pt-4">
          <span className="font-mono text-xs text-ink">
            {post.author.name}
          </span>
          <Link
            href={`/posts/${post.id}`}
            className="font-mono text-xs font-semibold uppercase tracking-wider text-ink transition-colors group-hover:text-accent"
          >
            Читати &rarr;
          </Link>
        </div>
      </div>
    </article>
  );
}
