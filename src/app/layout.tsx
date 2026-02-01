import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: '이력서 메이커 - 나만의 전문적인 이력서 만들기',
  description: '쉽고 빠르게 전문가 수준의 이력서를 만들어보세요.',
  robots: {
    index: false,
    follow: false,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang='ko'>
      <body className='antialiased'>{children}</body>
    </html>
  );
}
