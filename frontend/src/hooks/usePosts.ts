'use client';

import { keepPreviousData, useQuery } from '@tanstack/react-query';
import { fetchPosts, type FetchPostsParams } from '@/lib/api/posts';

export const usePostsQuery = ({
  search = '',
  page = 1,
  limit = 6,
}: FetchPostsParams) => {
  return useQuery({
    queryKey: ['posts', { search: search.trim(), page, limit }],
    queryFn: () => fetchPosts({ search, page, limit }),
    placeholderData: keepPreviousData,
  });
};
