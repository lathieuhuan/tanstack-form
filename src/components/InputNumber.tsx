import { Input, type InputProps } from "./Input";
import { useTranslation } from "react-i18next";

type InputNumberProps = Omit<InputProps, "value" | "onChange"> & {
  allowClear?: boolean;
  value?: number | null;
  onChange?: (value: number | null) => void;
};

export function InputNumber({ allowClear = false, value, onChange, ...props }: InputNumberProps) {
  const { t } = useTranslation(["common"]);

  const handleChange = (value: string) => {
    if (value === "") {
      onChange?.(allowClear ? null : 0);
      return;
    }

    const number = parseInt(value);

    if (isNaN(number)) {
      return;
    }

    onChange?.(number);
  };

  return (
    <Input placeholder={t("common:ENTER")} {...props} value={value ?? ""} onChange={handleChange} />
  );
}
