import type { ReactNode } from 'react';

interface H3Props {
  element?: 'h3' | 'p' | 'span';
  children: ReactNode;
}

export function H3({ element = 'h3', children }: H3Props) {
  const styles = 'font-heading text-2xl font-semibold text-foreground';

  switch (element) {
    case 'p':
      return <p className={styles}>{children}</p>;
    case 'span':
      return <span className={styles}>{children}</span>;
    default:
      return <h3 className={styles}>{children}</h3>;
  }
}