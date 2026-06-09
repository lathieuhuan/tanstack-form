import { cva } from "class-variance-authority";
import type { HTMLAttributes } from "react";

import { cn } from "@/utils/style";

const variants = cva(
  "w-full overflow-hidden rounded-sm px-2 py-1.5 text-left text-sm transition-colors disabled:pointer-events-none disabled:opacity-50",
  {
    variants: {
      active: { true: "", false: "" },
      invalid: { true: "", false: "" },
    },
    compoundVariants: [
      {
        active: false,
        invalid: false,
        className: "text-sidebar-foreground hover:bg-gray-100",
      },
      {
        active: true,
        invalid: false,
        className: "text-sidebar-foreground bg-gray-200 font-medium",
      },
      {
        active: false,
        invalid: true,
        className: "text-destructive hover:bg-destructive/10 hover:text-destructive",
      },
      {
        active: true,
        invalid: true,
        className:
          "bg-destructive/10 font-medium text-destructive bg-destructive/20 text-destructive",
      },
    ],
    defaultVariants: {
      active: false,
      invalid: false,
    },
  },
);

type ContentItemProps = HTMLAttributes<HTMLButtonElement> & {
  invalid?: boolean;
  active?: boolean;
};

export function ContentItem({ className, active, invalid, ...rest }: ContentItemProps) {
  return (
    <button type="button" className={cn(variants({ active, invalid }), className)} {...rest} />
  );
}
