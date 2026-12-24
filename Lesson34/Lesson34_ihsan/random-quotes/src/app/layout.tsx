import type { Metadata } from 'next';
import { Playfair_Display, Inter } from 'next/font/google';
import type { ReactNode } from 'react';
import { Auth0Provider } from '@auth0/nextjs-auth0/client';
import { QuotesContextProvider } from '@/app/QuotesContext';
import { TopNav } from '@/app/Navbar';
import { auth0 } from '@/lib/auth0';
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

export default async function RootLayout({ children }: RootLayoutProps) {
  // Giving the user to the provider avoids a flash of the wrong navbar links.
  const session = await auth0.getSession();

  return (
    <html
      lang='en'
      className={`${inter.variable} ${playfairDisplay.variable} h-full antialiased`}
      suppressHydrationWarning
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body className='flex min-h-full flex-col' suppressHydrationWarning>
        <Auth0Provider user={session?.user}>
          <QuotesContextProvider>
            <TopNav />
            {children}
          </QuotesContextProvider>
        </Auth0Provider>
      </body>
    </html>
  );
}