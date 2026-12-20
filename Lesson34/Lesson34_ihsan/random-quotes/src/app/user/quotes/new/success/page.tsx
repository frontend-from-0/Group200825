import Link from 'next/link';

export default function QuoteSubmittedPage() {
  return (
    <main className='mx-auto flex w-full max-w-xl flex-1 flex-col items-center gap-6 px-4 py-10 text-center'>
      <h1 className='font-heading text-3xl font-semibold'>Thank you!</h1>
      <p>Quote was sent for review.</p>
      <Link href='/user/quotes/new' className='underline'>
        Add another quote
      </Link>
    </main>
  );
}