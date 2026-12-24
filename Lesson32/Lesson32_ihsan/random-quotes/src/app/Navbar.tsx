'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';

import {
  NavigationMenu,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
  navigationMenuTriggerStyle,
} from '@/components/ui/navigation-menu';
import { ThemeToggle } from '@/app/ThemeToggle';
import { cn } from '@/lib/utils';

interface AppRoute {
  name: string;
  url: string;
}

const appRoutes: AppRoute[] = [
  {
    name: 'Home',
    url: '/',
  },
  {
    name: 'My Liked Quotes',
    url: '/user/quotes/liked',
  },
];

export function TopNav() {
  const pathname = usePathname();

  return (
    <header className='border-b'>
      <div className='mx-auto flex w-full max-w-6xl items-center justify-between gap-2 px-4'>
        <NavigationMenu aria-label='Main' viewport={false} className='mx-0'>
          <NavigationMenuList className='justify-start gap-1'>
            {appRoutes.map(({ name, url }) => (
              <NavigationMenuItem key={url}>
                <NavigationMenuLink
                  asChild
                  active={pathname === url}
                  className={cn(
                    navigationMenuTriggerStyle(),
                    'px-3 aria-[current=page]:bg-chart-4/20 sm:px-4.5'
                  )}
                >
                  <Link href={url}>{name}</Link>
                </NavigationMenuLink>
              </NavigationMenuItem>
            ))}
          </NavigationMenuList>
        </NavigationMenu>
        <ThemeToggle />
      </div>
    </header>
  );
}