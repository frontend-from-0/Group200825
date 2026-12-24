'use client';

import { zodResolver } from '@hookform/resolvers/zod';
import { useRouter } from 'next/navigation';
import { useForm } from 'react-hook-form';
import { addNewQuote } from '@/app/user/quotes/new/actions';
import { Button } from '@/components/ui/button';
import {
  Field,
  FieldError,
  FieldGroup,
  FieldLabel,
} from '@/components/ui/field';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import {
  NativeSelect,
  NativeSelectOption,
} from '@/components/ui/native-select';
import {
  categories,
  newQuoteSchema,
  type NewQuoteInput,
} from '@/types/quotes';

export function AddQuoteForm() {
  const router = useRouter();
  const {
    register,
    handleSubmit,
    setError,
    formState: { errors, isSubmitting },
  } = useForm<NewQuoteInput>({
    resolver: zodResolver(newQuoteSchema),
    mode: 'onTouched',
  });

  // Runs only when the form is valid
  async function onSubmit(data: NewQuoteInput) {
    const result = await addNewQuote(data);

    if (result.success) {
      router.push('/user/quotes/new/success');
    } else {
      setError('root', { message: result.message });
    }
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} noValidate>
      <FieldGroup>
        <Field>
          <FieldLabel htmlFor='author'>Author</FieldLabel>
          <Input
            id='author'
            type='text'
            aria-invalid={Boolean(errors.author)}
            {...register('author')}
          />
          <FieldError>{errors.author?.message}</FieldError>
        </Field>

        <Field>
          <FieldLabel htmlFor='quote'>Quote</FieldLabel>
          <Textarea
            id='quote'
            aria-invalid={Boolean(errors.quote)}
            {...register('quote')}
          />
          <FieldError>{errors.quote?.message}</FieldError>
        </Field>

        <Field>
          <FieldLabel htmlFor='category'>Category</FieldLabel>
          <NativeSelect
            id='category'
            aria-invalid={Boolean(errors.category)}
            {...register('category')}
          >
            <NativeSelectOption value=''>Choose a category</NativeSelectOption>
            {categories.map((category) => (
              <NativeSelectOption key={category} value={category}>
                {category}
              </NativeSelectOption>
            ))}
          </NativeSelect>
          <FieldError>{errors.category?.message}</FieldError>
        </Field>

        <FieldError>{errors.root?.message}</FieldError>

        <Button type='submit' disabled={isSubmitting}>
          Create
        </Button>
      </FieldGroup>
    </form>
  );
}