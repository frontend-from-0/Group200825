'use client';

import Link from 'next/link';
import { useQuotes } from '@/app/QuotesContext';
import { Button } from '@/components/Button';
import { H3 } from '@/components/typography/H3';

export default function LikedQuotesPage() {
  const { quotes, handleUnlikeQuote } = useQuotes();
  const likedQuotes = quotes.filter((quote) => quote.likeCount > 0);

  return (
    <main className="min-h-screen flex flex-col items-center bg-slate-200 py-12 px-6">
      <section className="w-full max-w-2xl bg-slate-50/90 rounded-md p-8 shadow-sm">
        <div className="flex items-center justify-between border-b border-slate-200 pb-4 mb-6">
          <H3 element="h1">Liked Quotes</H3>
          <Link
            href="/"
            className="text-sm font-semibold text-slate-900 underline underline-offset-4"
          >
            Back to Quotes
          </Link>
        </div>

        {likedQuotes.length === 0 ? (
          <p className="text-slate-600 text-center py-8">
            No liked quotes yet. Like a quote on the main page to see it here.
          </p>
        ) : (
          <ul className="flex flex-col gap-4">
            {likedQuotes.map((item) => (
              <li
                key={item.id}
                className="p-4 rounded-md bg-white border border-slate-200 flex items-center justify-between gap-4"
              >
                <div>
                  <p className="font-medium text-slate-900">{item.quote}</p>
                  <p className="text-sm text-slate-600 mt-1">
                    - {item.author} ({item.likeCount}{' '}
                    {item.likeCount === 1 ? 'like' : 'likes'})
                  </p>
                </div>
                <Button variant="secondary" onClick={() => handleUnlikeQuote(item.id)}>
                  Unlike
                </Button>
              </li>
            ))}
          </ul>
        )}
      </section>
    </main>
  );
}