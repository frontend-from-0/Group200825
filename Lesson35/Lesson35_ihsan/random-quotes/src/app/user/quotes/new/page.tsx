import { redirect } from 'next/navigation';
import { AddQuoteForm } from '@/app/user/quotes/new/AddQuoteForm';
import { auth0 } from '@/lib/auth0';

export default async function AddNewQuotePage() {
  const session = await auth0.getSession();
  if (!session) {
    redirect('/auth/login?returnTo=/user/quotes/new');
  }

  return (
    <main className='mx-auto flex w-full max-w-xl flex-1 flex-col gap-8 px-4 py-10'>
      <h1 className='text-center font-heading text-3xl font-semibold'>
        Add a New Quote
      </h1>
      <AddQuoteForm />
    </main>
  );
}