import type { ChangeEvent, ComponentProps } from "react";
import { Input as InputPrimitive } from "@base-ui/react/input";
import { useTranslation } from "react-i18next";

import { cn } from "@/utils/style";

export type InputProps = Omit<ComponentProps<"input">, "onChange"> & {
  onChange?: (value: string, e: ChangeEvent<HTMLInputElement>) => void;
};

function Input({ className, type, onChange, ...props }: InputProps) {
  const { t } = useTranslation("common");

  return (
    <InputPrimitive
      type={type}
      data-slot="input"
      className={cn(
        "h-9 w-full min-w-0 rounded-sm border border-input bg-transparent px-2.5 py-1 text-base shadow-xs transition-[color,box-shadow] outline-none file:inline-flex file:h-7 file:border-0 file:bg-transparent file:text-sm file:font-medium file:text-foreground placeholder:text-muted-foreground focus-visible:border-ring focus-visible:ring-2 focus-visible:ring-ring/50 disabled:pointer-events-none disabled:cursor-not-allowed disabled:opacity-50 aria-invalid:border-destructive aria-invalid:ring-3 aria-invalid:ring-destructive/20 md:text-sm dark:bg-input/30 dark:aria-invalid:border-destructive/50 dark:aria-invalid:ring-destructive/40",
        className,
      )}
      autoComplete="off"
      placeholder={t("ENTER")}
      onChange={(e) => onChange?.(e.target.value, e)}
      {...props}
    />
  );
}

export { Input };

