import { FieldError } from "./Field";
import { useFieldError } from "./hooks/useFieldError";

export function FormError({ errors }: { errors: unknown[] }) {
  const message = useFieldError(errors);

  return <FieldError>{message}</FieldError>;
}
