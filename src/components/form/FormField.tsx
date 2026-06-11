import type { AnyFieldApi } from "@tanstack/react-form";
import type { HTMLAttributes, ReactElement } from "react";
import { cloneElement } from "react";

import { Field, FieldError, FieldLabel } from "@/components/Field";
import { useFieldError } from "./hooks/useFieldError";

type FormFieldChildProps = HTMLAttributes<HTMLElement> & {
  name?: string;
  "aria-invalid"?: boolean;
  value?: unknown;
  onChange?: (...args: unknown[]) => void;
  onBlur?: () => void;
};

type FormFieldProps = {
  field: AnyFieldApi;
  className?: string;
  label?: string;
  required?: boolean;
  defaultValue?: unknown;
  children: ReactElement<FormFieldChildProps>;
};

export function FormField({
  className,
  label,
  required,
  defaultValue,
  children,
  field,
}: FormFieldProps) {
  const { isTouched, isValid, errors } = field.state.meta;
  const value = field.state.value ?? defaultValue;

  const isInvalid = isTouched && !isValid;

  const error = useFieldError(errors);

  const handleBlur = () => {
    children.props.onBlur?.();
    field.handleBlur();
  };

  const handleChange = (...args: unknown[]) => {
    children.props.onChange?.(...args);
    field.handleChange(args[0]);
  };

  return (
    <Field className={className}>
      {label ? (
        <FieldLabel htmlFor={field.name} required={required}>
          {label}
        </FieldLabel>
      ) : (
        <span className="h-5 shrink-0" />
      )}
      {cloneElement(children, {
        id: field.name,
        name: field.name,
        "aria-invalid": isInvalid,
        value,
        onChange: handleChange,
        onBlur: handleBlur,
      })}

      {isTouched && !isValid ? <FieldError>{error}</FieldError> : null}
    </Field>
  );
}
