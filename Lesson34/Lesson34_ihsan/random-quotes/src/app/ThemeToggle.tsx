'use client';

import { MoonIcon, SunIcon } from '@phosphor-icons/react';
import { Button } from '@/components/ui/button';

export function ThemeToggle() {
  function handleThemeToggle(): void {
    const isDark = document.documentElement.classList.toggle('dark');
    localStorage.setItem('theme', isDark ? 'dark' : 'light');
  }
  return (
    <Button
      variant='ghost'
      size='icon-lg'
      aria-label='Toggle dark mode'
      onClick={handleThemeToggle}
    >
      <MoonIcon className='size-5 dark:hidden' aria-hidden='true' />
      <SunIcon className='hidden size-5 dark:block' aria-hidden='true' />
    </Button>
  );
}