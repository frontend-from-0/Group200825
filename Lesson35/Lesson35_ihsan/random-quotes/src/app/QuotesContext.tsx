'use client';

import {
  createContext,
  useContext,
  useState,
  useSyncExternalStore,
  type ReactNode,
} from 'react';
import { useUser } from '@auth0/nextjs-auth0/client';
import { quotes as initialQuotes, type Quote } from '@/quotes';
import { getRandomNumber } from '@/utils/helper-functions';
import {
  parseLikes,
  readLikes,
  saveLikes,
  subscribeToLikes,
} from '@/utils/likes-storage';

// A quote from the list plus the ids (user.sub) of the users who liked it.
export interface LikeableQuote extends Quote {
  id: number;
  likedBy: string[];
}

interface QuotesContextValue {
  quotes: LikeableQuote[];
  quoteIndex: number;
  handleQuoteIndexUpdate: () => void;
  handleLikeQuote: (targetId: number) => void;
  handleUnlikeQuote: (targetId: number) => void;
}

interface QuotesContextProviderProps {
  children: ReactNode;
}

// null means "no provider", and useQuotes turns that into a clear error.
const QuotesContext = createContext<QuotesContextValue | null>(null);

export function QuotesContextProvider({
  children,
}: QuotesContextProviderProps) {
  const { user } = useUser();
  const [quoteIndex, setQuoteIndex] = useState(0);
  // The server has no localStorage, so it renders with no likes ('{}').
  const savedLikes = useSyncExternalStore(
    subscribeToLikes,
    readLikes,
    () => '{}'
  );
  const likes = parseLikes(savedLikes);
  const quotes: LikeableQuote[] = initialQuotes.map((quote, id) => ({
    ...quote,
    id,
    likedBy: likes[id] ?? [],
  }));

  function handleQuoteIndexUpdate(): void {
    if (quotes.length <= 1) return;

    let nextIndex = getRandomNumber(0, quotes.length - 1);
    while (nextIndex === quoteIndex) {
      nextIndex = getRandomNumber(0, quotes.length - 1);
    }
    setQuoteIndex(nextIndex);
  }

  function handleLikeQuote(targetId: number): void {
    // Only logged in users can like, and only once per quote.
    if (!user) return;
    const likedBy = likes[targetId] ?? [];
    if (likedBy.includes(user.sub)) return;

    saveLikes({ ...likes, [targetId]: [...likedBy, user.sub] });
  }

  function handleUnlikeQuote(targetId: number): void {
    if (!user) return;
    const likedBy = likes[targetId] ?? [];

    saveLikes({
      ...likes,
      [targetId]: likedBy.filter((userId) => userId !== user.sub),
    });
  }

  return (
    <QuotesContext.Provider
      value={{
        quotes,
        quoteIndex,
        handleQuoteIndexUpdate,
        handleLikeQuote,
        handleUnlikeQuote,
      }}
    >
      {children}
    </QuotesContext.Provider>
  );
}

export function useQuotes(): QuotesContextValue {
  const context = useContext(QuotesContext);
  if (!context) {
    throw new Error('useQuotes must be used within a QuotesContextProvider');
  }
  return context;
}
