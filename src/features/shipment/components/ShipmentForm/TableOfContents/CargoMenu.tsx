import { useFormGroup } from "@tanstack/react-form";
import { useRef } from "react";
import { useTranslation } from "react-i18next";

import { SECTION_ID } from "../constants";
import { useFormMeta } from "../hooks/useFormMeta";

import { ContentLink } from "./ContentLink";

export function CargoMenu() {
  const { t } = useTranslation(["shipment"]);

  const { state: activeCargoIndex, form, setMeta } = useFormMeta((meta) => meta.activeCargoIndex);
  const { AppField } = form;

  const newCargoIndex = useRef(-1);

  const group = useFormGroup({
    form,
    name: `cargoItems[${activeCargoIndex}]`,
    onGroupSubmit: () => {
      setMeta("activeCargoIndex", newCargoIndex.current);
    },
  });

  const handleClickCargo = (index: number) => {
    group.handleSubmit();
    newCargoIndex.current = index;
  };

  return (
    <div>
      <ContentLink href={SECTION_ID.CARGO} className="font-semibold">
        {t("shipment:CARGOS")}
      </ContentLink>

      <AppField
        name="cargoItems"
        mode="array"
        children={(field) => (
          <ul className="mt-1 pl-6 space-y-1 text-sm">
            {field.state.value.map((cargo, index) => (
              <li key={index}>
                <ContentLink
                  href={SECTION_ID.CARGO}
                  onClick={() => handleClickCargo(index)}
                  active={index === activeCargoIndex}
                >
                  {cargo.description || t("shipment:NEW_CARGO")}
                </ContentLink>
              </li>
            ))}
          </ul>
        )}
      />
    </div>
  );
}
