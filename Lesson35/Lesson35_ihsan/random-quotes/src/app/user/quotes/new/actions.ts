'use server';

import { auth0 } from '@/lib/auth0';
import {
  newQuoteSchema,
  type AddNewQuoteResult,
  type NewQuoteInput,
} from '@/types/quotes';

export async function addNewQuote(
  data: NewQuoteInput
): Promise<AddNewQuoteResult> {
  const session = await auth0.getSession();
  if (!session) {
    return { success: false, message: 'Please log in to add a quote.' };
  }

  const result = newQuoteSchema.safeParse(data);
  if (!result.success) {
    return {
      success: false,
      message: 'Please check the form fields and try again.',
    };
  }

  return { success: true };
}