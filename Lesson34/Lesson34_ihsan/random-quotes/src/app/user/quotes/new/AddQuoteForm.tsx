'use client';

import { useActionState } from 'react';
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

export function AddQuoteForm() {
  const [state, formAction, isPending] = useActionState(addNewQuote, {});

  return (
    <form action={formAction} noValidate>
      <FieldGroup>
        <Field>
          <FieldLabel htmlFor='author'>Author</FieldLabel>
          <Input
            id='author'
            name='author'
            type='text'
            defaultValue={state.data?.author}
            aria-invalid={Boolean(state.errors?.author)}
          />
          <FieldError>{state.errors?.author?.[0]}</FieldError>
        </Field>

        <Field>
          <FieldLabel htmlFor="quote">Quote</FieldLabel>
          <Textarea
            id="quote"
            name="quote"
            defaultValue={state.data?.quote}
            aria-invalid={Boolean(state.errors?.quote)}
          />
          <FieldError>{state.errors?.quote?.[0]}</FieldError>
        </Field>

        <FieldError>{state.message}</FieldError>

        <Button type='submit' disabled={isPending}>
          Create
        </Button>
      </FieldGroup>
    </form>
  );
}