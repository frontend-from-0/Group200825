'use client';

import Link from 'next/link';
import { useQuotes } from './QuotesContext';
import { QuoteCard } from '@/components/QuoteCard';

export default function Home() {
  const { quotes, quoteIndex, handleQuoteIndexUpdate, handleLikeQuote } = useQuotes();
  const currentQuote = quotes[quoteIndex];

  if (!currentQuote) return null;

  const likedCount = quotes.filter((q) => q.likeCount > 0).length;

  return (
    <main className="min-h-screen flex flex-col items-center justify-center bg-slate-200 p-6 gap-6">
      <QuoteCard
        quote={currentQuote.quote}
        author={currentQuote.author}
        likeCount={currentQuote.likeCount}
        onLike={() => handleLikeQuote(currentQuote.id)}
        onNext={handleQuoteIndexUpdate}
      />

      <Link
        href="/user/quotes/liked"
        className="text-sm font-semibold text-slate-900 underline underline-offset-4"
      >
        Liked Quotes ({likedCount})
      </Link>
    </main>
  );
}