import type { AnchorHTMLAttributes } from "react";
import { cn } from "@/utils/style";

type ContentLinkProps = AnchorHTMLAttributes<HTMLAnchorElement> & {
  active?: boolean;
};

export function ContentLink({ active, href, className, ...rest }: ContentLinkProps) {
  return (
    <a
      href={`#${href}`}
      className={cn(
        "block rounded-sm px-2 py-1",
        active
          ? "bg-primary text-primary-foreground hover:bg-primary/80"
          : "hover:bg-[color-mix(in_oklch,var(--secondary),var(--foreground)_5%)]",
        className,
      )}
      {...rest}
    />
  );
}
