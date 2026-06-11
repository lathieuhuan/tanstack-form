import { useFormGroup, useStore, type DeepValue, type FieldApi } from "@tanstack/react-form";

import { DEFAULT_CARGO_ITEM } from "../constants";
import { useFormContext } from "../context";
import type { ShipmentFormInputs } from "../schema";

type CargoItemsFieldApi = FieldApi<
  ShipmentFormInputs,
  "cargoItems",
  DeepValue<ShipmentFormInputs, "cargoItems">,
  any,
  any,
  any,
  any,
  any,
  any,
  any,
  any,
  any,
  any,
  any,
  any,
  any,
  any,
  any,
  any,
  any,
  any,
  any,
  any
>;

type CargoItemsFieldMeta = {
  activeIndex: number;
  cargoCount: number;
};

type CargoItemsFieldOperations = {
  addCargo: () => void;
  removeCargo: (index: number) => void;
  switchCargo: (index: number) => void;
  isCargoVisited: (index: number) => boolean;
};

type CargoItemsFieldProps = {
  mode?: "array" | "value";
  children: (
    field: CargoItemsFieldApi,
    meta: CargoItemsFieldMeta,
    operations: CargoItemsFieldOperations,
  ) => React.ReactNode;
};

export function CargoItemsField({ mode = "array", children }: CargoItemsFieldProps) {
  const form = useFormContext();
  const { AppField, setFieldValue, store } = form;

  const meta = useStore(store, (state) => state.values.cargoItemsMeta);
  const { activeIndex } = meta;

  // No API to imperatively validate a form group so we use this hook.
  // Caution: it causes re-render on every state (value & meta) changes of the group.
  const activeCargo = useFormGroup({
    form,
    name: `cargoItems[${activeIndex}]`,
  });

  return (
    <AppField name="cargoItems" mode={mode}>
      {(field) => {
        const cargoItems = field.state.value;

        const addCargo = () => {
          const newIdNumber = meta.nextIdNumber + 1;
          const currentId = cargoItems.at(activeIndex)?.id;

          field.pushValue({
            ...DEFAULT_CARGO_ITEM,
            id: `${newIdNumber}`,
          });

          setFieldValue("cargoItemsMeta", (prev) => ({
            ...prev,
            activeIndex: cargoItems.length,
            visitedIds: currentId !== undefined ? [...prev.visitedIds, currentId] : prev.visitedIds,
            nextIdNumber: newIdNumber,
          }));

          activeCargo.handleSubmit();
        };

        const removeCargo = (index: number) => {
          const removedId = cargoItems.at(index)?.id;
          const newActiveIndex = Math.max(0, Math.min(activeIndex, cargoItems.length - 2));

          field.removeValue(index, { dontValidate: true });

          setFieldValue("cargoItemsMeta", (prev) => ({
            ...prev,
            activeIndex: newActiveIndex,
            visitedIds: prev.visitedIds.filter((id) => id !== removedId),
          }));
        };

        const switchCargo = (index: number) => {
          const currentId = cargoItems.at(activeIndex)?.id;

          setFieldValue("cargoItemsMeta", (prev) => ({
            ...prev,
            activeIndex: index,
            visitedIds: currentId !== undefined ? [...prev.visitedIds, currentId] : prev.visitedIds,
          }));

          activeCargo.handleSubmit();
        };

        return children(
          field,
          {
            activeIndex,
            cargoCount: cargoItems.length,
          },
          {
            addCargo,
            removeCargo,
            switchCargo,
            isCargoVisited: (index: number) => {
              const id = cargoItems.at(index)?.id;
              return id !== undefined && meta.visitedIds.includes(id);
            },
          },
        );
      }}
    </AppField>
  );
}
