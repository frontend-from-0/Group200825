'use client';

import { createContext, useContext, useState, type ReactNode } from 'react';
import { quotes as initialQuotes, type Quote } from '@/quotes';
import { getRandomNumber } from '@/utils/helper-functions';

// A quote from the list plus the data the app needs to track likes.
export interface LikeableQuote extends Quote {
  id: number;
  likeCount: number;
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
  const [quoteIndex, setQuoteIndex] = useState(0);
  const [quotes, setQuotes] = useState<LikeableQuote[]>(() =>
    initialQuotes.map((item, id) => ({
      ...item,
      id,
      likeCount: 0,
    }))
  );

  function handleQuoteIndexUpdate(): void {
    if (quotes.length <= 1) return;

    let nextIndex = getRandomNumber(0, quotes.length - 1);
    while (nextIndex === quoteIndex) {
      nextIndex = getRandomNumber(0, quotes.length - 1);
    }
    setQuoteIndex(nextIndex);
  }

  function handleLikeQuote(targetId: number): void {
    setQuotes((prevQuotes) =>
      prevQuotes.map((quote) =>
        quote.id === targetId
          ? { ...quote, likeCount: quote.likeCount + 1 }
          : quote
      )
    );
  }

  function handleUnlikeQuote(targetId: number): void {
    setQuotes((prevQuotes) =>
      prevQuotes.map((quote) =>
        quote.id === targetId
          ? { ...quote, likeCount: 0 }
          : quote
      )
    );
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