'use client';

import { ErrorMessage, Field, Form, Formik } from 'formik';
import * as Yup from 'yup';
import type { PostMutationPayload } from '@/lib/api/posts';
import type { Post } from '@/types/blog';

const postFormSchema = Yup.object({
  title: Yup.string()
    .trim()
    .min(3, 'Заголовок має містити щонайменше 3 символи')
    .max(160, 'Заголовок не може перевищувати 160 символів')
    .required('Заголовок обов’язковий'),
  excerpt: Yup.string()
    .trim()
    .max(320, 'Короткий опис не може перевищувати 320 символів'),
  content: Yup.string()
    .trim()
    .min(20, 'Текст поста має містити щонайменше 20 символів')
    .required('Текст поста обов’язковий'),
  imageUrl: Yup.string()
    .trim()
    .url('Вкажіть коректний URL (https://...)')
    .nullable(),
  published: Yup.boolean().required(),
});

interface PostFormModalProps {
  isOpen: boolean;
  editingPost: Post | null;
  isSubmitting: boolean;
  onClose: () => void;
  onSubmit: (values: PostMutationPayload) => void;
}

export function PostFormModal({
  isOpen,
  editingPost,
  isSubmitting,
  onClose,
  onSubmit,
}: PostFormModalProps) {
  if (!isOpen) {
    return null;
  }

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center overflow-y-auto bg-ink/50 p-4"
      role="dialog"
      aria-modal="true"
    >
      <div className="my-8 w-full max-w-2xl border border-ink bg-card p-6 shadow-[6px_6px_0px_#141413] sm:p-8">
        <div className="flex items-start justify-between border-b border-subtle pb-4">
          <div>
            <p className="font-mono text-[11px] uppercase tracking-widest text-accent">
              {editingPost ? 'Редагування матеріалу' : 'Новий матеріал'}
            </p>
            <h2 className="mt-1 font-serif text-2xl font-black text-ink sm:text-3xl">
              {editingPost ? 'Редагувати пост' : 'Створити пост'}
            </h2>
          </div>

          <button
            type="button"
            onClick={onClose}
            disabled={isSubmitting}
            className="cursor-pointer border border-ink bg-paper px-2.5 py-1 font-mono text-xs uppercase text-ink hover:bg-ink hover:text-card"
          >
            Закрити
          </button>
        </div>

        <Formik
          enableReinitialize
          initialValues={{
            title: editingPost?.title ?? '',
            excerpt: editingPost?.excerpt ?? '',
            content: editingPost?.content ?? '',
            imageUrl: editingPost?.imageUrl ?? '',
            published: editingPost?.published ?? true,
          }}
          validationSchema={postFormSchema}
          onSubmit={(values) => {
            onSubmit({
              title: values.title.trim(),
              excerpt: values.excerpt.trim() || undefined,
              content: values.content.trim(),
              imageUrl: values.imageUrl.trim() || null,
              published: values.published,
            });
          }}
        >
          <Form className="mt-5 space-y-4">
            <div>
              <label
                htmlFor="post-title"
                className="block font-mono text-xs uppercase tracking-wider text-ink"
              >
                Заголовок *
              </label>
              <Field
                id="post-title"
                name="title"
                type="text"
                placeholder="Назва статті..."
                className="mt-1.5 w-full border border-ink bg-paper px-3.5 py-2 text-sm text-ink outline-none focus:border-accent"
              />
              <ErrorMessage
                name="title"
                component="p"
                className="mt-1 text-xs text-accent"
              />
            </div>

            <div>
              <label
                htmlFor="post-excerpt"
                className="block font-mono text-xs uppercase tracking-wider text-ink"
              >
                Короткий опис (необов’язково)
              </label>
              <Field
                id="post-excerpt"
                name="excerpt"
                as="textarea"
                rows={2}
                placeholder="Якщо залишити порожнім — згенерується з тексту..."
                className="mt-1.5 w-full border border-ink bg-paper px-3.5 py-2 text-sm text-ink outline-none focus:border-accent"
              />
              <ErrorMessage
                name="excerpt"
                component="p"
                className="mt-1 text-xs text-accent"
              />
            </div>

            <div>
              <label
                htmlFor="post-imageUrl"
                className="block font-mono text-xs uppercase tracking-wider text-ink"
              >
                URL обкладинки (необов’язково)
              </label>
              <Field
                id="post-imageUrl"
                name="imageUrl"
                type="url"
                placeholder="https://images.unsplash.com/..."
                className="mt-1.5 w-full border border-ink bg-paper px-3.5 py-2 text-sm text-ink outline-none focus:border-accent"
              />
              <ErrorMessage
                name="imageUrl"
                component="p"
                className="mt-1 text-xs text-accent"
              />
            </div>

            <div>
              <label
                htmlFor="post-content"
                className="block font-mono text-xs uppercase tracking-wider text-ink"
              >
                Текст статті *
              </label>
              <Field
                id="post-content"
                name="content"
                as="textarea"
                rows={6}
                placeholder="Основний вміст публікації..."
                className="mt-1.5 w-full border border-ink bg-paper px-3.5 py-2 text-sm text-ink outline-none focus:border-accent"
              />
              <ErrorMessage
                name="content"
                component="p"
                className="mt-1 text-xs text-accent"
              />
            </div>

            <label className="flex cursor-pointer items-center gap-2.5 pt-1 text-sm text-ink">
              <Field
                type="checkbox"
                name="published"
                className="h-4 w-4 accent-[#D94E28]"
              />
              <span>Опублікувати одразу на головній</span>
            </label>

            <div className="flex items-center justify-end gap-3 border-t border-subtle pt-4">
              <button
                type="button"
                onClick={onClose}
                disabled={isSubmitting}
                className="cursor-pointer border border-ink bg-paper px-4 py-2 font-mono text-xs font-semibold uppercase tracking-wider text-ink hover:bg-subtle disabled:opacity-50"
              >
                Скасувати
              </button>
              <button
                type="submit"
                disabled={isSubmitting}
                className="cursor-pointer border border-ink bg-ink px-5 py-2 font-mono text-xs font-semibold uppercase tracking-wider text-card transition-colors hover:bg-accent disabled:opacity-50"
              >
                {isSubmitting
                  ? 'Збереження...'
                  : editingPost
                    ? 'Зберегти зміни'
                    : 'Опублікувати'}
              </button>
            </div>
          </Form>
        </Formik>
      </div>
    </div>
  );
}
