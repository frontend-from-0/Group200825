import { redirect } from 'next/navigation';
import { LikedQuotesList } from '@/app/user/quotes/liked/LikedQuotesList';
import { auth0 } from '@/lib/auth0';

export default async function LikedQuotesPage() {
  // Checked on the server, so logged out users never receive this page.
  const session = await auth0.getSession();
  if (!session) {
    redirect('/auth/login?returnTo=/user/quotes/liked');
  }

  return (
    <main className='mx-auto flex w-full max-w-5xl flex-1 flex-col gap-8 px-4 py-10'>
      <h1 className='text-center font-heading text-3xl font-semibold sm:text-4xl'>
        Liked Quotes
      </h1>
      <LikedQuotesList userId={session.user.sub} />
    </main>
  );
}
