import type { Metadata } from 'next';
import Layout from '@/layouts/MainLayout';
import '@/globals.css';

export const metadata: Metadata = {
  title: 'Agentic Framework',
  description: 'Multi-Agent AI Orchestration System',
  icons: {
    icon: '/favicon.ico',
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <head>
        <meta name="viewport" content="width=device-width, initial-scale=1" />
      </head>
      <body>
        <Layout>{children}</Layout>
      </body>
    </html>
  );
}
