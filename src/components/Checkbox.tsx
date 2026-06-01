import type { InputHTMLAttributes } from "react";
import { cn } from "@/utils/style";

type CheckboxProps = Omit<InputHTMLAttributes<HTMLInputElement>, "onChange"> & {
  onChange?: (checked: boolean) => void;
};

export function Checkbox(props: CheckboxProps) {
  return (
    <input
      type="checkbox"
      {...props}
      className={cn("border border-gray-400 rounded-md size-5", props.className)}
      onChange={(e) => {
        props.onChange?.(e.target.checked);
      }}
    />
  );
}
