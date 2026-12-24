'use server';

import { redirect } from 'next/navigation';
import { z } from 'zod';
import { auth0 } from '@/lib/auth0';

export interface AddNewQuoteState {
  message?: string;
  errors?: {
    author?: string[];
    quote?: string[];
  };
  data?: {
    author: string;
    quote: string;
  };
}

const newQuoteSchema = z.object({
  author: z
    .string()
    .trim()
    .min(2, 'Author must be at least 2 characters long.')
    .max(50, 'Author must be 50 characters or shorter.'),
  quote: z
    .string()
    .trim()
    .min(5, 'Quote must be at least 5 characters long.')
    .max(300, 'Quote must be 300 characters or shorter.')
});

export async function addNewQuote(
  _previousState: AddNewQuoteState,
  formData: FormData
): Promise<AddNewQuoteState> {
  const data = {
    author: String(formData.get('author') ?? ''),
    quote: String(formData.get('quote') ?? ''),
  };

  const session = await auth0.getSession();
  if (!session) {
    return { message: 'Please log in to add a quote.', data };
  }

  const result = newQuoteSchema.safeParse(data);
  if (!result.success) {
    return { errors: z.flattenError(result.error).fieldErrors, data };
  }

  redirect('/user/quotes/new/success');
}