import type { CargoItemSchema, FormValues } from "./schema";
import { schema } from "./schema";

import { formOpts, useForm } from "./context";

import { LogButton } from "@/components/form";
import { ActiveCargo } from "./ActiveCargo";
import { Header } from "./Header";
import { TableOfContents } from "./TableOfContents";
import { HazardousDeclaration } from "./HazardousDeclaration";

type ShipmentFormProps = {
  onSubmit?: (values: FormValues) => void;
};

export function ShipmentForm({ onSubmit }: ShipmentFormProps) {
  const form = useForm({
    ...formOpts,
    onSubmit: ({ value }) => {
      console.log("Submit");
      console.log(value);
      onSubmit?.(schema.parse(value));
    },
    onSubmitInvalid: ({ formApi }) => {
      console.log("Submit invalid");
      console.log(formApi.getAllErrors());
    },
  });

  const { AppForm, Subscribe, SubmitButton } = form;

  const isHazardous = (cargoItems: CargoItemSchema[]) => {
    return cargoItems.some((cargo) => cargo.isHazardous);
  };

  return (
    <AppForm>
      <div className="flex gap-4 relative items-start">
        <div className="pt-4 grow space-y-4">
          <Header />
          <ActiveCargo />
        </div>

        <div className="pt-4 w-72 shrink-0 sticky top-0 space-y-4">
          <TableOfContents />

          <Subscribe selector={(state) => isHazardous(state.values.cargoItems)}>
            {(isHazardous) => {
              return isHazardous ? <HazardousDeclaration /> : null;
            }}
          </Subscribe>

          <div className="flex justify-end gap-2">
            <LogButton form={form} />
            <SubmitButton form={form} />
          </div>
        </div>
      </div>
    </AppForm>
  );
}
