import { Router } from 'express';
import {
  create,
  getAdminPosts,
  getPostById,
  getPosts,
  remove,
  update,
} from '../controllers/post.controller.js';
import { authMiddleware, requireAdmin } from '../middlewares/auth.js';
import { validateBody } from '../middlewares/validate.js';
import { createPostSchema, updatePostSchema } from '../utils/post.validation.js';

const router = Router();

router.get('/', getPosts);
router.get('/admin/all', authMiddleware, requireAdmin, getAdminPosts);
router.get('/:id', getPostById);

router.post('/', authMiddleware, requireAdmin, validateBody(createPostSchema), create);
router.patch('/:id', authMiddleware, requireAdmin, validateBody(updatePostSchema), update);
router.delete('/:id', authMiddleware, requireAdmin, remove);

export { router as postRoutes };
