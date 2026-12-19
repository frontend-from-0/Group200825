import { H3 } from '@/components/typography/H3';
import { Button } from '@/components/Button';

export function QuoteCard({ quote, author, likeCount, onLike, onNext }) {
  return (
    <section className="bg-slate-50/80 rounded-md p-8 flex flex-col w-full max-w-xl shadow-sm">
      <H3 element="p">{quote}</H3>
      <span className="text-md font-semibold text-slate-900 self-end mt-4">
        - {author}
      </span>

      <div className="mt-8 flex items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <Button variant="secondary" onClick={onLike}>
            Like
          </Button>
          <span className="text-sm font-semibold text-slate-700">
            {likeCount} {likeCount === 1 ? 'Like' : 'Likes'}
          </span>
        </div>

        <Button variant="primary" onClick={onNext}>
          Next Quote
        </Button>
      </div>
    </section>
  );
}