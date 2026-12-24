import { z } from 'zod';
export const categories = ['Motivation', 'Life', 'Humor', 'Other'] as const;

export const newQuoteSchema = z.object({
  author: z
    .string()
    .trim()
    .min(2, 'Author must be at least 2 characters long.')
    .max(50, 'Author must be 50 characters or shorter.'),
  quote: z
    .string()
    .trim()
    .min(5, 'Quote must be at least 5 characters long.')
    .max(300, 'Quote must be 300 characters or shorter.'),
  category: z.enum(categories, 'Please choose a category.'),
});

export type NewQuoteInput = z.infer<typeof newQuoteSchema>;

export interface AddNewQuoteResult {
  success: boolean;
  message?: string;
}