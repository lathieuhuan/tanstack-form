import type { AnyFieldApi } from "@tanstack/react-form";
import type { AriaAttributes, ReactElement } from "react";
import { cloneElement } from "react";

import { Field, FieldError, FieldLabel } from "@/components/Field";
import { Select, type SelectProps } from "../Select";
import { useFieldError } from "./hooks/useFieldError";

type FormFieldChildProps = AriaAttributes & {
  id?: string;
  name?: string;
  value?: unknown;
  onChange?: (...args: unknown[]) => void;
  onBlur?: () => void;
};

type FormFieldProps = {
  field: AnyFieldApi;
  className?: string;
  label?: string;
  required?: boolean;
  loading?: boolean;
  defaultValue?: unknown;
  children: ReactElement<FormFieldChildProps>;
};

export function FormField({
  className,
  label,
  required,
  loading,
  defaultValue,
  children,
  field,
}: FormFieldProps) {
  const { isBlurred, isTouched, isValid, errors } = field.state.meta;
  const error = useFieldError(errors);

  const value = field.state.value ?? defaultValue;
  const invalid = (isBlurred || isTouched) && !isValid;

  return (
    <Field className={className}>
      {label ? (
        <FieldLabel htmlFor={field.name} required={required} loading={loading}>
          {label}
        </FieldLabel>
      ) : (
        <span className="h-5 shrink-0" />
      )}
      {cloneElement(children, {
        id: field.name,
        name: field.name,
        "aria-invalid": invalid,
        value,
        ...mapFieldToSpecificChildProps(field, children),
      })}

      {invalid ? <FieldError>{error}</FieldError> : null}
    </Field>
  );
}

function isSelect(child: ReactElement): child is ReactElement<SelectProps<string>> {
  return child.type === Select;
}

function mapFieldToSpecificChildProps(
  field: AnyFieldApi,
  child: ReactElement<FormFieldChildProps>,
): object {
  //
  const handleChange = (...args: unknown[]) => {
    child.props.onChange?.(...args);
    field.handleChange(args[0]);
  };

  const handleBlur = () => {
    child.props.onBlur?.();
    field.handleBlur();
  };

  if (isSelect(child)) {
    const props: Partial<SelectProps<string>> = {
      onChange: (value, event) => {
        handleChange(value, event);

        if (event.reason === "input-clear") {
          field.handleBlur();
        }
      },
      onOpenChange: (open, event) => {
        if (open) {
          field.setMeta((state) => ({ ...state, isTouched: true }));
        } else {
          field.handleBlur();
        }

        child.props.onOpenChange?.(open, event);
      },
    };

    return props;
  }

  return {
    onChange: handleChange,
    onBlur: handleBlur,
  };
}
