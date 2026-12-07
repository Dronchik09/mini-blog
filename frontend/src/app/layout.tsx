import type { Metadata } from 'next';
import { Inter, JetBrains_Mono, Playfair_Display } from 'next/font/google';
import { AuthProvider } from '@/components/AuthProvider/AuthProvider';
import { Header } from '@/components/Header/Header';
import { TanStackProvider } from '@/components/TanStackProvider/TanStackProvider';
import { getServerUser } from '@/lib/auth/serverSession';
import './globals.css';

const inter = Inter({
  variable: '--font-inter',
  subsets: ['latin', 'cyrillic'],
});

const playfair = Playfair_Display({
  variable: '--font-playfair',
  subsets: ['latin', 'cyrillic'],
  weight: ['600', '700', '800', '900'],
});

const jetbrainsMono = JetBrains_Mono({
  variable: '--font-jetbrains',
  subsets: ['latin', 'cyrillic'],
});

export const metadata: Metadata = {
  title: 'ШПАЛЬТА — Міні-блог',
  description: 'Незалежний міні-блог на Next.js, Express та PostgreSQL',
};

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const user = await getServerUser();

  return (
    <html
      lang="uk"
      className={`${inter.variable} ${playfair.variable} ${jetbrainsMono.variable} h-full antialiased`}
    >
      <body className="flex min-h-full flex-col bg-paper text-ink">
        <TanStackProvider>
          <AuthProvider initialUser={user}>
            <Header initialUser={user} />
            <main className="mx-auto w-full max-w-6xl flex-1 px-4 py-8 sm:px-6 sm:py-10">
              {children}
            </main>
            <footer className="border-t border-ink bg-card px-4 py-6 sm:px-6">
              <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-2 font-mono text-xs text-muted sm:flex-row sm:items-center">
                <span>ШПАЛЬТА • Міні-блог</span>
                <span>Next.js App Router + Express + Prisma</span>
              </div>
            </footer>
          </AuthProvider>
        </TanStackProvider>
      </body>
    </html>
  );
}
