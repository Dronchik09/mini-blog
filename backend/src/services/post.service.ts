import type { Prisma } from '@prisma/client';
import { prisma } from '../lib/prisma.js';
import { createHttpError } from '../utils/httpError.js';
import type { CreatePostInput, UpdatePostInput } from '../utils/post.validation.js';

const postSelect = {
  id: true,
  title: true,
  excerpt: true,
  content: true,
  imageUrl: true,
  published: true,
  createdAt: true,
  updatedAt: true,
  author: {
    select: {
      id: true,
      name: true,
    },
  },
} as const;

const buildExcerpt = (content: string, provided?: string): string => {
  if (provided && provided.trim()) {
    return provided.trim();
  }

  const plainText = content.replace(/\s+/g, ' ').trim();
  if (plainText.length <= 160) {
    return plainText;
  }

  return `${plainText.slice(0, 157)}...`;
};

interface ListPostsParams {
  search?: string;
  page?: number;
  limit?: number;
  onlyPublished?: boolean;
}

export const listPosts = async ({
  search = '',
  page = 1,
  limit = 6,
  onlyPublished = true,
}: ListPostsParams) => {
  const safePage = Math.max(1, page);
  const safeLimit = Math.min(50, Math.max(1, limit));
  const query = search.trim();

  const where: Prisma.PostWhereInput = {};

  if (onlyPublished) {
    where.published = true;
  }

  if (query) {
    where.OR = [
      { title: { contains: query, mode: 'insensitive' } },
      { excerpt: { contains: query, mode: 'insensitive' } },
      { content: { contains: query, mode: 'insensitive' } },
    ];
  }

  const [items, total] = await Promise.all([
    prisma.post.findMany({
      where,
      select: postSelect,
      orderBy: { createdAt: 'desc' },
      skip: (safePage - 1) * safeLimit,
      take: safeLimit,
    }),
    prisma.post.count({ where }),
  ]);

  return {
    items,
    pagination: {
      page: safePage,
      limit: safeLimit,
      total,
      totalPages: Math.max(1, Math.ceil(total / safeLimit)),
    },
  };
};

export const getPostById = async (id: string) => {
  const post = await prisma.post.findUnique({
    where: { id },
    select: postSelect,
  });

  if (!post) {
    throw createHttpError(404, 'Пост не знайдено');
  }

  return post;
};

export const createPost = async (authorId: string, input: CreatePostInput) => {
  return prisma.post.create({
    data: {
      title: input.title,
      excerpt: buildExcerpt(input.content, input.excerpt),
      content: input.content,
      imageUrl: input.imageUrl ?? null,
      published: input.published ?? true,
      authorId,
    },
    select: postSelect,
  });
};

export const updatePost = async (id: string, input: UpdatePostInput) => {
  const existing = await prisma.post.findUnique({
    where: { id },
    select: { id: true, content: true },
  });

  if (!existing) {
    throw createHttpError(404, 'Пост не знайдено');
  }

  const data: Prisma.PostUpdateInput = {};

  if (input.title !== undefined) data.title = input.title;
  if (input.content !== undefined) data.content = input.content;
  if (input.imageUrl !== undefined) data.imageUrl = input.imageUrl;
  if (input.published !== undefined) data.published = input.published;

  if (input.excerpt !== undefined) {
    const contentForExcerpt = input.content ?? existing.content;
    data.excerpt = buildExcerpt(contentForExcerpt, input.excerpt);
  }

  return prisma.post.update({
    where: { id },
    data,
    select: postSelect,
  });
};

export const deletePost = async (id: string) => {
  const existing = await prisma.post.findUnique({
    where: { id },
    select: { id: true },
  });

  if (!existing) {
    throw createHttpError(404, 'Пост не знайдено');
  }

  await prisma.post.delete({ where: { id } });
};
