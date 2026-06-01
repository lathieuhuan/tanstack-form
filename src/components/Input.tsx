import type { InputHTMLAttributes } from "react";
import { useTranslation } from "react-i18next";

import { cn } from "@/utils/style";

export type InputProps = Omit<InputHTMLAttributes<HTMLInputElement>, "onChange"> & {
  onChange?: (value: string) => void;
};

export function Input(props: InputProps) {
  const { t } = useTranslation(["common"]);

  return (
    <input
      placeholder={t("common:ENTER")}
      {...props}
      className={cn("border border-gray-400 rounded-md px-2 py-1.5", props.className)}
      onChange={(e) => props.onChange?.(e.target.value)}
    />
  );
}
