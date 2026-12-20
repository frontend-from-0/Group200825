import type { Metadata } from 'next';
import { Playfair_Display, Inter } from 'next/font/google';
import type { ReactNode } from 'react';
import { QuotesContextProvider } from '@/app/QuotesContext';
import { TopNav } from '@/app/Navbar';
import './globals.css';

const inter = Inter({
  variable: '--font-sans',
  subsets: ['latin'],
});

const playfairDisplay = Playfair_Display({
  variable: '--font-heading',
  subsets: ['latin'],
});

export const metadata: Metadata = {
  title: 'Random Quotes Application',
  description: 'Read random quotes and save the ones you like',
};
const themeScript = `
  const savedTheme = localStorage.getItem('theme');
  const systemIsDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
  if (savedTheme === 'dark' || (!savedTheme && systemIsDark)) {
    document.documentElement.classList.add('dark');
  }
`;

interface RootLayoutProps {
  children: ReactNode;
}

export default function RootLayout({ children }: RootLayoutProps) {
  return (
    <html
      lang='en'
      className={`${inter.variable} ${playfairDisplay.variable} h-full antialiased`}
      suppressHydrationWarning
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body className='flex min-h-full flex-col'>
        <QuotesContextProvider>
          <TopNav />
          {children}
        </QuotesContextProvider>
      </body>
    </html>
  );
}