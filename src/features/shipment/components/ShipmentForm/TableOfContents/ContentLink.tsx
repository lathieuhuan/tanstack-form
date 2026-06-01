import type { AnchorHTMLAttributes } from 'react';
import { cn } from '@/utils/style';

type ContentLinkProps = AnchorHTMLAttributes<HTMLAnchorElement> & {
  active?: boolean;
};

export function ContentLink({ active, href, className, ...rest }: ContentLinkProps) {
  return (
    <a
      href={`#${href}`}
      className={cn(
        'block rounded-sm px-2 py-0.5',
        active ? 'bg-blue-100 hover:bg-blue-200' : 'hover:bg-gray-200',
        className,
      )}
      {...rest}
    />
  );
}
