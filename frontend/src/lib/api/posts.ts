import type { Post, PostsResponse } from "@/types/blog";
import { api, backendApi } from "./client";

export interface FetchPostsParams {
  search?: string;
  page?: number;
  limit?: number;
}

export interface PostMutationPayload {
  title: string;
  excerpt?: string;
  content: string;
  imageUrl?: string | null;
  published: boolean;
}

export const fetchPosts = async ({
  search = "",
  page = 1,
  limit = 6,
}: FetchPostsParams = {}): Promise<PostsResponse> => {
  const { data } = await backendApi.get<PostsResponse>("/posts", {
    params: {
      ...(search.trim() ? { search: search.trim() } : {}),
      page,
      limit,
    },
  });
  return data;
};

export const fetchPostById = async (id: string): Promise<Post> => {
  const { data } = await backendApi.get<{ post: Post }>(`/posts/${id}`);
  return data.post;
};

export const fetchAdminPosts = async ({
  search = "",
  page = 1,
  limit = 20,
}: FetchPostsParams = {}): Promise<PostsResponse> => {
  const { data } = await api.get<PostsResponse>("/admin/posts", {
    params: {
      ...(search.trim() ? { search: search.trim() } : {}),
      page,
      limit,
    },
  });
  return data;
};

export const createAdminPost = async (
  payload: PostMutationPayload,
): Promise<Post> => {
  const { data } = await api.post<{ post: Post }>("/admin/posts", payload);
  return data.post;
};

export const updateAdminPost = async (
  id: string,
  payload: Partial<PostMutationPayload>,
): Promise<Post> => {
  const { data } = await api.patch<{ post: Post }>(
    `/admin/posts/${id}`,
    payload,
  );
  return data.post;
};

export const deleteAdminPost = async (id: string): Promise<void> => {
  await api.delete(`/admin/posts/${id}`);
};
