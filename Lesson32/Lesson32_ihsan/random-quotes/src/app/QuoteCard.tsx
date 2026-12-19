import { HeartIcon } from '@phosphor-icons/react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardFooter } from '@/components/ui/card';
import { H3 } from '@/components/typography/H3';

interface QuoteCardProps {
  quote: string;
  author: string;
  likeCount: number;
  onLike: () => void;
  onNext: () => void;
}

export function QuoteCard({
  quote,
  author,
  likeCount,
  onLike,
  onNext,
}: QuoteCardProps) {
  return (
    <Card className='w-full max-w-xl sm:py-10'>
      <CardContent className='flex flex-col gap-4 sm:px-10' aria-live='polite'>
        <H3 element='p'>{quote}</H3>
        <p className='self-end text-base text-muted-foreground'>- {author}</p>
      </CardContent>
      <CardFooter className='flex-col gap-3 sm:flex-row sm:justify-between sm:px-10'>
        <Button
          variant='outline'
          size='lg'
          className='w-full sm:w-auto'
          aria-label={`Like this quote, ${likeCount} likes`}
          onClick={onLike}
        >
          <HeartIcon
            weight={likeCount > 0 ? 'fill' : 'regular'}
            className='text-destructive'
            aria-hidden='true'
          />
          {likeCount}
        </Button>
        <Button size='lg' className='w-full sm:w-auto' onClick={onNext}>
          Next Quote
        </Button>
      </CardFooter>
    </Card>
  );
}