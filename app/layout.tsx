import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'LiveFlow - GitHub Live Follower Count',
  description: 'Real-time GitHub follower counter with beautiful styling',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
