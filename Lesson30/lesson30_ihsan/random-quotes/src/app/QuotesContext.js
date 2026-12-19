'use client';

import { createContext, useContext, useState } from 'react';
import { quotes as initialQuotes } from '@/quotes';
import { getRandomNumber } from '@/utils/helper-functions';

const QuotesContext = createContext(null);

export function QuotesContextProvider({ children }) {
  const [quoteIndex, setQuoteIndex] = useState(0);
  const [quotes, setQuotes] = useState(() =>
    initialQuotes.map((item, id) => ({
      ...item,
      id,
      likeCount: typeof item.likeCount === 'number' ? item.likeCount : 0,
    }))
  );

  function handleQuoteIndexUpdate() {
    if (quotes.length <= 1) return;

    let nextIndex = getRandomNumber(0, quotes.length - 1);
    while (nextIndex === quoteIndex) {
      nextIndex = getRandomNumber(0, quotes.length - 1);
    }
    setQuoteIndex(nextIndex);
  }

  function handleLikeQuote(targetId = quotes[quoteIndex]?.id) {
    if (targetId === undefined) return;

    setQuotes((prevQuotes) =>
      prevQuotes.map((quote) =>
        quote.id === targetId
          ? { ...quote, likeCount: quote.likeCount + 1 }
          : quote
      )
    );
  }

  function handleUnlikeQuote(targetId) {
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

export function useQuotes() {
  const context = useContext(QuotesContext);
  if (!context) {
    throw new Error('useQuotes must be used within a QuotesContextProvider');
  }
  return context;
}