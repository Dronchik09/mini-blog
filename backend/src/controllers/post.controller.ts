import type { NextFunction, Request, Response } from 'express';
import {
  createPost,
  deletePost,
  getPostById as findPostById,
  listPosts,
  updatePost,
} from '../services/post.service.js';
import type { CreatePostInput, UpdatePostInput } from '../utils/post.validation.js';

export const getPosts = async (
  req: Request,
  res: Response,
  next: NextFunction,
): Promise<void> => {
  try {
    const search = typeof req.query.search === 'string' ? req.query.search : '';
    const page = Number(req.query.page) || 1;
    const limit = Number(req.query.limit) || 6;

    const result = await listPosts({ search, page, limit, onlyPublished: true });
    res.status(200).json(result);
  } catch (error) {
    next(error);
  }
};

export const getAdminPosts = async (
  req: Request,
  res: Response,
  next: NextFunction,
): Promise<void> => {
  try {
    const search = typeof req.query.search === 'string' ? req.query.search : '';
    const page = Number(req.query.page) || 1;
    const limit = Number(req.query.limit) || 20;

    const result = await listPosts({ search, page, limit, onlyPublished: false });
    res.status(200).json(result);
  } catch (error) {
    next(error);
  }
};

export const getPostById = async (
  req: Request<{ id: string }>,
  res: Response,
  next: NextFunction,
): Promise<void> => {
  try {
    const post = await findPostById(req.params.id);
    res.status(200).json({ post });
  } catch (error) {
    next(error);
  }
};

export const create = async (
  req: Request,
  res: Response,
  next: NextFunction,
): Promise<void> => {
  try {
    const post = await createPost(req.user!.userId, req.body as CreatePostInput);
    res.status(201).json({ post });
  } catch (error) {
    next(error);
  }
};

export const update = async (
  req: Request<{ id: string }>,
  res: Response,
  next: NextFunction,
): Promise<void> => {
  try {
    const post = await updatePost(req.params.id, req.body as UpdatePostInput);
    res.status(200).json({ post });
  } catch (error) {
    next(error);
  }
};

export const remove = async (
  req: Request<{ id: string }>,
  res: Response,
  next: NextFunction,
): Promise<void> => {
  try {
    await deletePost(req.params.id);
    res.status(200).json({ message: 'Пост видалено' });
  } catch (error) {
    next(error);
  }
};
