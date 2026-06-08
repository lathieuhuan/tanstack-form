import type { AnyFormApi } from "@tanstack/react-form";
import type { ButtonHTMLAttributes } from "react";
import { useStore } from "@tanstack/react-form";

import { Button } from "../Button";

type SubmitButtonProps = Omit<ButtonHTMLAttributes<HTMLButtonElement>, "type" | "form"> & {
  form: AnyFormApi;
};

export function SubmitButton({ form, onClick, ...props }: SubmitButtonProps) {
  const [isSubmitting, errors] = useStore(form.store, (state) => [
    state.isSubmitting,
    state.errors,
  ]);

  console.log("form errors", errors);

  const children = props.children || (isSubmitting ? "Submitting..." : "Submit");

  return (
    <Button
      type="submit"
      onClick={(e) => {
        onClick?.(e);
        form.handleSubmit();
      }}
      {...props}
      disabled={isSubmitting || props.disabled}
    >
      {children}
    </Button>
  );
}
