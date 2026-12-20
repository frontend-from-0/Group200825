'use client';

import { useUser } from '@auth0/nextjs-auth0/client';
import { useQuotes } from '@/app/QuotesContext';
import { QuoteCard } from '@/app/QuoteCard';

export default function Home() {
  const { user } = useUser();
  const {
    quotes,
    quoteIndex,
    handleQuoteIndexUpdate,
    handleLikeQuote,
    handleUnlikeQuote,
  } = useQuotes();
  const { id, quote, author, likedBy } = quotes[quoteIndex];
  const isLiked = user ? likedBy.includes(user.sub) : false;

  return (
    <main className='flex flex-1 flex-col items-center justify-center gap-8 px-4 py-10'>
      <h1 className='text-center font-heading text-3xl font-semibold sm:text-4xl'>
        Random Quotes
      </h1>
      <QuoteCard
        quote={quote}
        author={author}
        likeCount={likedBy.length}
        isLoggedIn={Boolean(user)}
        isLiked={isLiked}
        onLikeToggle={() =>
          isLiked ? handleUnlikeQuote(id) : handleLikeQuote(id)
        }
        onNext={handleQuoteIndexUpdate}
      />
    </main>
  );
}
