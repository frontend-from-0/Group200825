import { Geist, Geist_Mono } from 'next/font/google';
import Link from 'next/link';
import './globals.css';
import { QuotesContextProvider } from './QuotesContext';

const geistSans = Geist({
  variable: '--font-geist-sans',
  subsets: ['latin'],
});

const geistMono = Geist_Mono({
  variable: '--font-geist-mono',
  subsets: ['latin'],
});

export const metadata = {
  title: 'Random Quotes Application',
  description: 'Random Quotes Application with React Context',
};

export default function RootLayout({ children }) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full">
        <QuotesContextProvider>
          <nav className="bg-slate-50 p-4">
            <ul className="flex justify-center gap-6 font-semibold text-slate-900">
              <li>
                <Link href="/">Home</Link>
              </li>
              <li>
                <Link href="/user/quotes/liked">Liked Quotes</Link>
              </li>
            </ul>
          </nav>
          {children}
        </QuotesContextProvider>
      </body>
    </html>
  );
}