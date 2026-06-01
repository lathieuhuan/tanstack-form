import type { AnyFormApi } from "@tanstack/react-form";
import { Button } from "../Button";

type LogButtonProps = {
  form: AnyFormApi;
};

export function LogButton({ form, ...props }: LogButtonProps) {
  return (
    <Button
      variant="default"
      onClick={() => console.log(form.state.values)}
      {...props}
    >
      Log
    </Button>
  );
}
