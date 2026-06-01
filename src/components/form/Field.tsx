import type { HTMLAttributes, LabelHTMLAttributes } from "react";
import { cn } from "@/utils/style";

type FieldProps = HTMLAttributes<HTMLDivElement>;

export function Field({ className, children, ...rest }: FieldProps) {
  return (
    <div className={cn("flex flex-col gap-1", className)} {...rest}>
      {children}
    </div>
  );
}

export function FieldLabel({
  className,
  children,
  ...rest
}: LabelHTMLAttributes<HTMLLabelElement>) {
  return (
    <label className={cn("inline-block w-fit text-sm text-gray-900", className)} {...rest}>
      {children}
    </label>
  );
}

export function FieldError({ className, children, ...rest }: HTMLAttributes<HTMLDivElement>) {
  return (
    <div className={cn("text-red-500 text-sm", className)} {...rest}>
      {children}
    </div>
  );
}
