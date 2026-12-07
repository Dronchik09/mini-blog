import * as yup from 'yup';

export const createPostSchema = yup.object({
  title: yup
    .string()
    .trim()
    .min(3, 'Заголовок має містити щонайменше 3 символи')
    .max(160, 'Заголовок не може перевищувати 160 символів')
    .required('Заголовок обов’язковий'),
  excerpt: yup
    .string()
    .trim()
    .max(320, 'Короткий опис не може перевищувати 320 символів')
    .optional(),
  content: yup
    .string()
    .trim()
    .min(20, 'Текст поста має містити щонайменше 20 символів')
    .required('Текст поста обов’язковий'),
  imageUrl: yup
    .string()
    .trim()
    .url('Некоректний URL зображення')
    .nullable()
    .optional()
    .transform((value) => (value === '' ? null : value)),
  published: yup.boolean().optional().default(true),
});

export const updatePostSchema = yup
  .object({
    title: yup
      .string()
      .trim()
      .min(3, 'Заголовок має містити щонайменше 3 символи')
      .max(160, 'Заголовок не може перевищувати 160 символів')
      .optional(),
    excerpt: yup
      .string()
      .trim()
      .max(320, 'Короткий опис не може перевищувати 320 символів')
      .optional(),
    content: yup
      .string()
      .trim()
      .min(20, 'Текст поста має містити щонайменше 20 символів')
      .optional(),
    imageUrl: yup
      .string()
      .trim()
      .url('Некоректний URL зображення')
      .nullable()
      .optional()
      .transform((value) => (value === '' ? null : value)),
    published: yup.boolean().optional(),
  })
  .test(
    'at-least-one-field',
    'Потрібно передати хоча б одне поле для оновлення',
    (value) =>
      Boolean(
        value &&
          (value.title !== undefined ||
            value.excerpt !== undefined ||
            value.content !== undefined ||
            value.imageUrl !== undefined ||
            value.published !== undefined),
      ),
  );

export type CreatePostInput = yup.InferType<typeof createPostSchema>;
export type UpdatePostInput = yup.InferType<typeof updatePostSchema>;
