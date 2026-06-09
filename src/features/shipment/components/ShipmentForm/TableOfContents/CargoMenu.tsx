import { useFormGroup, useStore } from "@tanstack/react-form";
import { TriangleAlert } from "lucide-react";
import { useTranslation } from "react-i18next";

import { useFormMeta } from "../hooks/useFormMeta";

import { ContentItem } from "./ContentItem";

type CargoMenuProps = {
  onClickCargo: () => void;
};

export function CargoMenu({ onClickCargo }: CargoMenuProps) {
  const { t } = useTranslation(["shipment"]);

  const { state: activeCargoIndex, form, setMeta } = useFormMeta((meta) => meta.activeCargoIndex);
  const { FormGroup } = form;

  const cargoCount = useStore(form.store, (state) => state.values.cargoItems.length);

  const prevCargo = useFormGroup({
    form,
    name: `cargoItems[${activeCargoIndex}]`,
  });

  const handleClickCargo = (index: number) => {
    prevCargo.handleSubmit();
    setMeta("activeCargoIndex", index);
    onClickCargo();
  };

  return (
    <div>
      <ContentItem className="font-semibold" onClick={onClickCargo}>
        {t("shipment:CARGOS")}
      </ContentItem>

      <ul className="mt-1 pl-6 space-y-1 text-sm">
        {Array.from({ length: cargoCount }).map((_, index) => (
          <li key={index}>
            <FormGroup name={`cargoItems[${index}]`}>
              {({ state: { meta, value: cargo } }) => {
                const showError = !meta.isValid && meta.isTouched;

                return (
                  <ContentItem
                    className="flex items-center gap-1"
                    active={index === activeCargoIndex}
                    invalid={showError}
                    onClick={() => handleClickCargo(index)}
                  >
                    <span>{cargo.description || cargo.name || t("shipment:NEW_CARGO")}</span>

                    {showError && <TriangleAlert className="size-4 shrink-0" />}
                  </ContentItem>
                );
              }}
            </FormGroup>
          </li>
        ))}
      </ul>
    </div>
  );
}
