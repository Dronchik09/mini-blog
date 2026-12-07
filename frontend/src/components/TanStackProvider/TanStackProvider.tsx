'use client';

import { useState, type ReactNode } from 'react';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { Toaster } from 'react-hot-toast';

interface TanStackProviderProps {
  children: ReactNode;
}

export function TanStackProvider({ children }: TanStackProviderProps) {
  const [queryClient] = useState(
    () =>
      new QueryClient({
        defaultOptions: {
          queries: {
            staleTime: 30_000,
            refetchOnWindowFocus: false,
          },
        },
      }),
  );

  return (
    <QueryClientProvider client={queryClient}>
      {children}
      <Toaster
        position="bottom-right"
        toastOptions={{
          duration: 3500,
          className:
            '!rounded-none !border !border-[#141413] !bg-[#FFFDF9] !text-[#141413] !shadow-[4px_4px_0px_#141413] !font-sans !text-sm',
        }}
      />
    </QueryClientProvider>
  );
}
