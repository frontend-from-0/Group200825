'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useUser } from '@auth0/nextjs-auth0/client';

import { Button } from '@/components/ui/button';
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
  requiresLogin: boolean;
}

const appRoutes: AppRoute[] = [
  {
    name: 'Home',
    url: '/',
    requiresLogin: false,
  },
  {
    name: 'My Liked Quotes',
    url: '/user/quotes/liked',
    requiresLogin: true,
  },
  {
    name: 'Add Quote',
    url: '/user/quotes/new',
    requiresLogin: true,  
  },
];

export function TopNav() {
  const pathname = usePathname();
  const { user, isLoading } = useUser();
  const visibleRoutes = appRoutes.filter(
    ({ requiresLogin }) => !requiresLogin || user
  );

  return (
    <header className='border-b'>
      <div className='mx-auto flex w-full max-w-6xl flex-wrap items-center justify-between gap-x-2 px-4'>
        <NavigationMenu
          aria-label='Main'
          viewport={false}
          className='mx-0 w-auto max-w-full flex-none'
        >
          <NavigationMenuList className='flex-wrap justify-start gap-1'>
            {visibleRoutes.map(({ name, url }) => (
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

        <div className='ml-auto flex items-center gap-2 py-2'>
          {/* Auth0 routes need a full page load, so these are <a>, not <Link>. */}
          {user && (
            <>
              <span className='hidden max-w-48 truncate text-sm text-muted-foreground md:inline'>
                {user.name ?? user.email}
              </span>
              <Button asChild variant='outline'>
                <a href='/auth/logout'>Log out</a>
              </Button>
            </>
          )}
          {!user && !isLoading && (
            <>
              <Button asChild variant='outline'>
                <a href='/auth/login'>Log in</a>
              </Button>
              <Button asChild>
                <a href='/auth/login?screen_hint=signup'>Sign up</a>
              </Button>
            </>
          )}
          <ThemeToggle />
        </div>
      </div>
    </header>
  );
}
