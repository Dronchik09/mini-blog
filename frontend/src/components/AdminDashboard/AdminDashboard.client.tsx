'use client';

import Link from 'next/link';
import { useState } from 'react';
import { ConfirmModal } from '@/components/ConfirmModal/ConfirmModal';
import { PostFormModal } from '@/components/PostFormModal/PostFormModal';
import {
  useAdminPostsQuery,
  useCreatePostMutation,
  useDeletePostMutation,
  useUpdatePostMutation,
} from '@/hooks/useAdminPosts';
import type { PostMutationPayload } from '@/lib/api/posts';
import type { Post } from '@/types/blog';

export function AdminDashboard() {
  const { data, isLoading, isError } = useAdminPostsQuery();
  const createMutation = useCreatePostMutation();
  const updateMutation = useUpdatePostMutation();
  const deleteMutation = useDeletePostMutation();

  const [isFormOpen, setIsFormOpen] = useState(false);
  const [editingPost, setEditingPost] = useState<Post | null>(null);
  const [deletingPost, setDeletingPost] = useState<Post | null>(null);

  const posts = data?.items ?? [];

  const handleOpenCreate = () => {
    setEditingPost(null);
    setIsFormOpen(true);
  };

  const handleOpenEdit = (post: Post) => {
    setEditingPost(post);
    setIsFormOpen(true);
  };

  const handleFormSubmit = (values: PostMutationPayload) => {
    if (editingPost) {
      updateMutation.mutate(
        { id: editingPost.id, payload: values },
        {
          onSuccess: () => {
            setIsFormOpen(false);
            setEditingPost(null);
          },
        },
      );
      return;
    }

    createMutation.mutate(values, {
      onSuccess: () => {
        setIsFormOpen(false);
      },
    });
  };

  const handleConfirmDelete = () => {
    if (!deletingPost) {
      return;
    }

    deleteMutation.mutate(deletingPost.id, {
      onSuccess: () => {
        setDeletingPost(null);
      },
    });
  };

  return (
    <section className="space-y-8">
      <div className="flex flex-col gap-4 border-b border-ink pb-6 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="font-mono text-xs uppercase tracking-widest text-accent">
            Панель адміністратора
          </p>
          <h1 className="mt-1 font-serif text-4xl font-black tracking-tight text-ink">
            Редакція матеріалів
          </h1>
        </div>

        <button
          type="button"
          onClick={handleOpenCreate}
          className="cursor-pointer border border-ink bg-accent px-5 py-2.5 font-mono text-xs font-semibold uppercase tracking-wider text-card shadow-[4px_4px_0px_#141413] transition-all hover:bg-accent-hover"
        >
          + Новий пост
        </button>
      </div>

      {isError && (
        <div className="border border-ink bg-card p-6 text-sm text-accent">
          Не вдалося завантажити список постів.
        </div>
      )}

      {isLoading ? (
        <div className="space-y-3">
          {[1, 2, 3].map((item) => (
            <div key={item} className="h-20 animate-pulse border border-subtle bg-card" />
          ))}
        </div>
      ) : posts.length === 0 ? (
        <div className="border border-ink bg-card p-10 text-center">
          <p className="font-serif text-2xl font-bold text-ink">
            Поки що немає жодного поста
          </p>
          <p className="mt-2 text-sm text-muted">
            Натисніть «+ Новий пост», щоб додати першу публікацію.
          </p>
        </div>
      ) : (
        <div className="divide-y divide-ink border border-ink bg-card shadow-[5px_5px_0px_#141413]">
          {posts.map((post) => {
            const formattedDate = new Intl.DateTimeFormat('uk-UA', {
              day: 'numeric',
              month: 'short',
              year: 'numeric',
            }).format(new Date(post.createdAt));

            return (
              <div
                key={post.id}
                className="flex flex-col justify-between gap-4 p-5 sm:flex-row sm:items-center"
              >
                <div className="min-w-0 flex-1">
                  <div className="flex flex-wrap items-center gap-2 font-mono text-[11px] uppercase tracking-wider">
                    <span
                      className={`border px-2 py-0.5 ${
                        post.published
                          ? 'border-ink bg-ink text-card'
                          : 'border-subtle bg-paper text-muted'
                      }`}
                    >
                      {post.published ? 'Опубліковано' : 'Чернетка'}
                    </span>
                    <span className="text-muted">{formattedDate}</span>
                    <span className="text-muted">&bull;</span>
                    <span className="text-muted">{post.author.name}</span>
                  </div>

                  <h2 className="mt-2 truncate font-serif text-xl font-bold text-ink">
                    {post.title}
                  </h2>
                  <p className="mt-1 line-clamp-1 text-sm text-muted">
                    {post.excerpt}
                  </p>
                </div>

                <div className="flex shrink-0 flex-wrap items-center gap-2">
                  <Link
                    href={`/posts/${post.id}`}
                    className="border border-ink bg-paper px-3 py-1.5 font-mono text-xs uppercase tracking-wider text-ink transition-colors hover:bg-subtle"
                  >
                    Переглянути
                  </Link>
                  <button
                    type="button"
                    onClick={() => handleOpenEdit(post)}
                    className="cursor-pointer border border-ink bg-card px-3 py-1.5 font-mono text-xs uppercase tracking-wider text-ink transition-colors hover:bg-ink hover:text-card"
                  >
                    Редагувати
                  </button>
                  <button
                    type="button"
                    onClick={() => setDeletingPost(post)}
                    className="cursor-pointer border border-ink bg-card px-3 py-1.5 font-mono text-xs uppercase tracking-wider text-accent transition-colors hover:bg-accent hover:text-card"
                  >
                    Видалити
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      )}

      <PostFormModal
        isOpen={isFormOpen}
        editingPost={editingPost}
        isSubmitting={createMutation.isPending || updateMutation.isPending}
        onClose={() => {
          setIsFormOpen(false);
          setEditingPost(null);
        }}
        onSubmit={handleFormSubmit}
      />

      <ConfirmModal
        isOpen={Boolean(deletingPost)}
        title="Видалити пост?"
        description={
          deletingPost
            ? `Матеріал «${deletingPost.title}» буде остаточно видалено з бази даних.`
            : ''
        }
        isLoading={deleteMutation.isPending}
        onConfirm={handleConfirmDelete}
        onCancel={() => setDeletingPost(null)}
      />
    </section>
  );
}
