'use client';

import Link from 'next/link';
import { useQuotes } from '@/app/QuotesContext';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';

export default function LikedQuotesPage() {
  const { quotes, handleUnlikeQuote } = useQuotes();
  const likedQuotes = quotes.filter((quote) => quote.likeCount > 0);

  return (
    <main className='mx-auto flex w-full max-w-5xl flex-1 flex-col gap-8 px-4 py-10'>
      <h1 className='text-center font-heading text-3xl font-semibold sm:text-4xl'>
        Liked Quotes
      </h1>

      {likedQuotes.length === 0 ? (
        <div className='flex flex-col items-center gap-4 text-center'>
          <p className='text-muted-foreground'>
            You have not liked any quotes yet.
          </p>
          <Button asChild size='lg'>
            <Link href='/'>Find a quote</Link>
          </Button>
        </div>
      ) : (
        <ul className='grid gap-4 md:grid-cols-2'>
          {likedQuotes.map(({ id, quote, author, likeCount }) => (
            <li key={id}>
              <Card className='h-full'>
                <CardContent className='flex flex-1 flex-col gap-3'>
                  <p className='font-heading text-lg font-medium'>{quote}</p>
                  <p className='text-muted-foreground'>- {author}</p>
                  <div className='mt-auto flex items-center justify-between gap-4 pt-2'>
                    <span>
                      {likeCount} {likeCount === 1 ? 'like' : 'likes'}
                    </span>
                    <Button
                      variant='outline'
                      aria-label={`Unlike quote: ${quote}`}
                      onClick={() => handleUnlikeQuote(id)}
                    >
                      Unlike
                    </Button>
                  </div>
                </CardContent>
              </Card>
            </li>
          ))}
        </ul>
      )}
    </main>
  );
}