import { HeartIcon } from '@phosphor-icons/react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardFooter } from '@/components/ui/card';
import { H3 } from '@/components/typography/H3';

interface QuoteCardProps {
  quote: string;
  author: string;
  likeCount: number;
  isLoggedIn: boolean;
  isLiked: boolean;
  onLikeToggle: () => void;
  onNext: () => void;
}

export function QuoteCard({
  quote,
  author,
  likeCount,
  isLoggedIn,
  isLiked,
  onLikeToggle,
  onNext,
}: QuoteCardProps) {
  const likeButtonContent = (
    <>
      <HeartIcon
        weight={isLiked ? 'fill' : 'regular'}
        className='text-destructive'
        aria-hidden='true'
      />
      {likeCount}
    </>
  );

  return (
    <Card className='w-full max-w-xl sm:py-10'>
      <CardContent className='flex flex-col gap-4 sm:px-10' aria-live='polite'>
        <H3 element='p'>{quote}</H3>
        <p className='self-end text-base text-muted-foreground'>- {author}</p>
      </CardContent>
      <CardFooter className='flex-col gap-3 sm:flex-row sm:justify-between sm:px-10'>
        {isLoggedIn ? (
          <Button
            variant='outline'
            size='lg'
            className='w-full sm:w-auto'
            aria-label={`Like this quote, ${likeCount} likes`}
            aria-pressed={isLiked}
            onClick={onLikeToggle}
          >
            {likeButtonContent}
          </Button>
        ) : (
          <Button
            asChild
            variant='outline'
            size='lg'
            className='w-full sm:w-auto'
          >
            <a href='/auth/login'>
              {likeButtonContent}
              <span>Log in to like</span>
            </a>
          </Button>
        )}
        <Button size='lg' className='w-full sm:w-auto' onClick={onNext}>
          Next Quote
        </Button>
      </CardFooter>
    </Card>
  );
}
