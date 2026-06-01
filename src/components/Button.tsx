import type { ButtonHTMLAttributes } from "react";

import { cn } from "@/utils/style";

type ButtonProps = ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: "primary" | "default" | "danger";
};

export function Button({ variant = "primary", ...props }: ButtonProps) {
  const variants = {
    primary: "bg-blue-500 text-white",
    default: "bg-white text-gray-800 border border-gray-300",
    danger: "bg-red-500 text-white",
  };

  return (
    <button
      type="button"
      {...props}
      className={cn(
        variants[variant],
        "px-4 py-1.5 rounded-md cursor-pointer",
        props.className,
      )}
    />
  );
}
