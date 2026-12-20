'use client';

import { useQuotes } from '@/app/QuotesContext';
import { QuoteCard } from '@/app/QuoteCard';

export default function Home() {
  const { quotes, quoteIndex, handleQuoteIndexUpdate, handleLikeQuote } =
    useQuotes();
  const { id, quote, author, likeCount } = quotes[quoteIndex];

  return (
    <main className='flex flex-1 flex-col items-center justify-center gap-8 px-4 py-10'>
      <h1 className='text-center font-heading text-3xl font-semibold sm:text-4xl'>
        Random Quotes
      </h1>
      <QuoteCard
        quote={quote}
        author={author}
        likeCount={likeCount}
        onLike={() => handleLikeQuote(id)}
        onNext={handleQuoteIndexUpdate}
      />
    </main>
  );
}