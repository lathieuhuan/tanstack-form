import type { StandardSchemaV1Issue } from "@tanstack/react-form";
import { Plus, Trash2, TriangleAlert } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { useTranslation } from "react-i18next";

import { useFormContext } from "../context";

import { Button } from "@/components/Button";
import { Tooltip } from "@/components/Tooltip";
import { CargoItemsField } from "../components/CargoItemsField";
import { ContentItem } from "./ContentItem";

type CargoMenuProps = {
  onClickCargo: () => void;
};

export function CargoMenu({ onClickCargo }: CargoMenuProps) {
  const { t } = useTranslation(["common", "shipment"]);
  const { store } = useFormContext();

  const timeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const [invalidIndexes, setInvalidIndexes] = useState(new Set<string>());

  useEffect(() => {
    const cargoKeyRegex = /^cargoItems\[(\d+)\].*/;

    const updateInvalidIndexes = (errors: Record<string, StandardSchemaV1Issue[]>[]) => {
      const invalidIndexes = new Set<string>();

      for (const error of errors) {
        for (const key in error) {
          const match = key.match(cargoKeyRegex);

          if (match) {
            invalidIndexes.add(match[1]);
          }
        }
      }

      setInvalidIndexes(invalidIndexes);
    };

    const { unsubscribe } = store.subscribe((state) => {
      const errors = state.errors;

      if (timeoutRef.current != null) {
        clearTimeout(timeoutRef.current);
      }

      timeoutRef.current = setTimeout(() => {
        updateInvalidIndexes(errors);
      }, 250);
    });

    return () => unsubscribe();
  }, [store]);

  return (
    <CargoItemsField>
      {(field, { activeIndex }, { addCargo, removeCargo, switchCargo, isCargoVisited }) => (
        <div>
          <div className="flex items-center gap-2">
            <ContentItem className="w-fit font-semibold" onClick={onClickCargo}>
              {t("shipment:CARGOS")}
            </ContentItem>

            <Tooltip title={t("common:ACTION.ADD")}>
              <Button variant="default" size="icon-xs" onClick={addCargo}>
                <Plus />
              </Button>
            </Tooltip>
          </div>

          <ul className="mt-1 pl-6 space-y-1 text-sm">
            {field.state.value.map((cargo, index) => {
              const invalid = isCargoVisited(index) && invalidIndexes.has(index.toString());

              return (
                <li key={index} className="flex items-center gap-2 group">
                  <ContentItem
                    className="flex items-center gap-1"
                    active={index === activeIndex}
                    invalid={invalid}
                    onClick={() => switchCargo(index)}
                  >
                    <span className="truncate">
                      {cargo.description ||
                        `${t("shipment:CARGO")} ${cargo.id}` ||
                        t("shipment:NEW_CARGO")}
                    </span>

                    {invalid && <TriangleAlert className="size-4 shrink-0" />}
                  </ContentItem>

                  <Button
                    className="opacity-0 group-hover:opacity-100 transition-opacity"
                    size="icon-sm"
                    variant="destructive"
                    onClick={() => removeCargo(index)}
                  >
                    <Trash2 />
                  </Button>
                </li>
              );
            })}
          </ul>
        </div>
      )}
    </CargoItemsField>
  );
}
