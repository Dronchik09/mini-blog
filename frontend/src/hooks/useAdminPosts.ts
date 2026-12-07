'use client';

import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import toast from 'react-hot-toast';
import { getApiErrorMessage } from '@/lib/api/client';
import {
  createAdminPost,
  deleteAdminPost,
  fetchAdminPosts,
  updateAdminPost,
  type PostMutationPayload,
} from '@/lib/api/posts';

export const useAdminPostsQuery = () => {
  return useQuery({
    queryKey: ['admin-posts'],
    queryFn: () => fetchAdminPosts({ page: 1, limit: 50 }),
  });
};

export const useCreatePostMutation = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (payload: PostMutationPayload) => createAdminPost(payload),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['admin-posts'] });
      queryClient.invalidateQueries({ queryKey: ['posts'] });
      toast.success('Пост створено');
    },
    onError: (error) => {
      toast.error(getApiErrorMessage(error, 'Не вдалося створити пост'));
    },
  });
};

export const useUpdatePostMutation = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({
      id,
      payload,
    }: {
      id: string;
      payload: Partial<PostMutationPayload>;
    }) => updateAdminPost(id, payload),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['admin-posts'] });
      queryClient.invalidateQueries({ queryKey: ['posts'] });
      toast.success('Пост оновлено');
    },
    onError: (error) => {
      toast.error(getApiErrorMessage(error, 'Не вдалося оновити пост'));
    },
  });
};

export const useDeletePostMutation = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (id: string) => deleteAdminPost(id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['admin-posts'] });
      queryClient.invalidateQueries({ queryKey: ['posts'] });
      toast.success('Пост видалено');
    },
    onError: (error) => {
      toast.error(getApiErrorMessage(error, 'Не вдалося видалити пост'));
    },
  });
};
