import { HydrationBoundary, QueryClient, dehydrate } from '@tanstack/react-query';
import { PostsFeed } from '@/components/PostsFeed/PostsFeed.client';
import { fetchPosts } from '@/lib/api/posts';

export const dynamic = 'force-dynamic';

export default async function HomePage() {
  const queryClient = new QueryClient();

  try {
    await queryClient.prefetchQuery({
      queryKey: ['posts', { search: '', page: 1, limit: 6 }],
      queryFn: () => fetchPosts({ search: '', page: 1, limit: 6 }),
    });
  } catch {
    // Client component handles offline/error state gracefully
  }

  return (
    <HydrationBoundary state={dehydrate(queryClient)}>
      <PostsFeed />
    </HydrationBoundary>
  );
}
