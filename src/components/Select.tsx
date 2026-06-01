import type { SelectHTMLAttributes } from "react";
import { cn } from "@/utils/style";

type SelectValue = string | number;

export type SelectOption<T extends SelectValue> = {
  label: string;
  value: T;
  disabled?: boolean;
};

type SelectProps<T extends SelectValue> = Omit<
  SelectHTMLAttributes<HTMLSelectElement>,
  "onChange"
> & {
  options: SelectOption<T>[];
  onChange?: (value: T) => void;
};

export function Select<T extends SelectValue>({
  className,
  options,
  onChange,
  ...props
}: SelectProps<T>) {
  return (
    <select
      className={cn("border border-gray-400 rounded-md px-2 py-1.5 bg-white", className)}
      onChange={(e) => onChange?.(e.target.value as T)}
      {...props}
    >
      {options.map((option) => (
        <option key={option.value} value={option.value} disabled={option.disabled}>
          {option.label}
        </option>
      ))}
    </select>
  );
}
