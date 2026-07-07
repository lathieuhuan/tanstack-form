import type { ChangeEvent } from "react";
import { useTranslation } from "react-i18next";

import { Input, type InputProps } from "./Input";

type BaseInputNumberProps = Omit<InputProps, "value" | "onChange"> & {
  value?: number | null;
};

/** Default */
type NullableInputNumberProps = BaseInputNumberProps & {
  allowEmpty?: true;
  onChange?: (value: number | undefined, e: ChangeEvent<HTMLInputElement>) => void;
};

type NonNullableInputNumberProps = BaseInputNumberProps & {
  allowEmpty: false;
  /** Default 0 */
  emptyValue?: number;
  onChange?: (value: number, e: ChangeEvent<HTMLInputElement>) => void;
};

type InputNumberProps = NullableInputNumberProps | NonNullableInputNumberProps;

export function InputNumber(props: InputNumberProps) {
  const { t } = useTranslation(["common"]);

  const handleChange = (value: string, e: ChangeEvent<HTMLInputElement>) => {
    const number = parseInt(value);

    if (isNaN(number)) {
      return;
    }

    props.onChange?.(number, e);
  };

  if (props.allowEmpty === false) {
    const { allowEmpty, emptyValue = 0, value, onChange, ...rest } = props;

    return (
      <Input
        placeholder={t("common:ENTER")}
        value={value == null ? "" : `${value}`}
        onChange={(value, e) => {
          if (value === "") {
            onChange?.(emptyValue, e);
            return;
          }

          handleChange(value, e);
        }}
        {...rest}
      />
    );
  }

  const { allowEmpty, value, onChange, ...rest } = props;

  return (
    <Input
      placeholder={t("common:ENTER")}
      value={value == null ? "" : `${value}`}
      onChange={(value, e) => {
        if (value === "") {
          onChange?.(undefined, e);
          return;
        }

        handleChange(value, e);
      }}
      {...rest}
    />
  );
}
