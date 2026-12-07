'use client';

import { useState } from 'react';
import { useDebounce } from 'use-debounce';
import { PostCard } from '@/components/PostCard/PostCard';
import { usePostsQuery } from '@/hooks/usePosts';

const PAGE_LIMIT = 6;

export function PostsFeed() {
  const [search, setSearch] = useState('');
  const [page, setPage] = useState(1);
  const [debouncedSearch] = useDebounce(search, 350);

  const { data, isLoading, isFetching, isError } = usePostsQuery({
    search: debouncedSearch,
    page,
    limit: PAGE_LIMIT,
  });

  const handleSearchChange = (value: string) => {
    setSearch(value);
    setPage(1);
  };

  const posts = data?.items ?? [];
  const pagination = data?.pagination;
  const isFirstPageUnfiltered = page === 1 && !debouncedSearch.trim();

  return (
    <section className="space-y-8">
      <div className="flex flex-col gap-4 border-b border-ink pb-6 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="font-mono text-xs uppercase tracking-widest text-accent">
            Стрічка матеріалів
          </p>
          <h1 className="mt-1 font-serif text-4xl font-black tracking-tight text-ink sm:text-5xl">
            Останні публікації
          </h1>
        </div>

        <div className="w-full sm:w-80">
          <label
            htmlFor="post-search"
            className="block font-mono text-[11px] uppercase tracking-wider text-muted"
          >
            Пошук по статтях
          </label>
          <div className="relative mt-1">
            <input
              id="post-search"
              type="search"
              value={search}
              onChange={(event) => handleSearchChange(event.target.value)}
              placeholder="Ключове слово..."
              className="w-full border border-ink bg-card px-3.5 py-2 text-sm text-ink outline-none transition-colors placeholder:text-muted/70 focus:border-accent"
            />
          </div>
        </div>
      </div>

      {isError && (
        <div className="border border-ink bg-card p-6 text-sm text-accent">
          Не вдалося завантажити пости. Перевірте, чи запущено бекенд.
        </div>
      )}

      {isLoading ? (
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {[1, 2, 3].map((item) => (
            <div key={item} className="h-80 animate-pulse border border-subtle bg-card" />
          ))}
        </div>
      ) : posts.length === 0 ? (
        <div className="border border-ink bg-card p-10 text-center">
          <p className="font-serif text-2xl font-bold text-ink">
            Нічого не знайдено
          </p>
          <p className="mt-2 text-sm text-muted">
            Спробуйте змінити пошуковий запит або скинути фільтр.
          </p>
          {search && (
            <button
              type="button"
              onClick={() => handleSearchChange('')}
              className="mt-4 cursor-pointer border border-ink bg-ink px-4 py-2 text-xs font-semibold uppercase tracking-wider text-card hover:bg-accent"
            >
              Скинути пошук
            </button>
          )}
        </div>
      ) : (
        <div
          className={`grid gap-6 md:grid-cols-2 lg:grid-cols-3 transition-opacity ${
            isFetching ? 'opacity-70' : 'opacity-100'
          }`}
        >
          {posts.map((post, index) => (
            <PostCard
              key={post.id}
              post={post}
              index={(page - 1) * PAGE_LIMIT + index}
              featured={isFirstPageUnfiltered && index === 0 && posts.length > 1}
            />
          ))}
        </div>
      )}

      {pagination && pagination.totalPages > 1 && (
        <div className="flex items-center justify-between border-t border-ink pt-6">
          <p className="font-mono text-xs text-muted">
            Сторінка {pagination.page} з {pagination.totalPages} (усього{' '}
            {pagination.total})
          </p>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setPage((prev) => Math.max(1, prev - 1))}
              disabled={page <= 1}
              className="cursor-pointer border border-ink bg-card px-4 py-1.5 font-mono text-xs uppercase tracking-wider text-ink transition-colors hover:bg-ink hover:text-card disabled:cursor-not-allowed disabled:opacity-40"
            >
              Назад
            </button>
            <button
              type="button"
              onClick={() =>
                setPage((prev) => Math.min(pagination.totalPages, prev + 1))
              }
              disabled={page >= pagination.totalPages}
              className="cursor-pointer border border-ink bg-card px-4 py-1.5 font-mono text-xs uppercase tracking-wider text-ink transition-colors hover:bg-ink hover:text-card disabled:cursor-not-allowed disabled:opacity-40"
            >
              Далі
            </button>
          </div>
        </div>
      )}
    </section>
  );
}
