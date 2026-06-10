import { Plus, TriangleAlert } from "lucide-react";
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
  const { FormGroup } = useFormContext();

  return (
    <CargoItemsField>
      {(field, { activeIndex }, { addCargo, switchCargo, isCargoVisited }) => (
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
            {field.state.value.map((_, index) => (
              <li key={index}>
                <FormGroup name={`cargoItems[${index}]`}>
                  {({ state: { meta, value: cargo } }) => {
                    const showError = !meta.isValid && isCargoVisited(index);

                    return (
                      <ContentItem
                        className="flex items-center gap-1"
                        active={index === activeIndex}
                        invalid={showError}
                        onClick={() => switchCargo(index)}
                      >
                        <span>
                          {cargo.description ||
                            `${t("shipment:CARGO")} ${cargo.id}` ||
                            t("shipment:NEW_CARGO")}
                        </span>

                        {showError && <TriangleAlert className="size-4 shrink-0" />}
                      </ContentItem>
                    );
                  }}
                </FormGroup>
              </li>
            ))}
          </ul>
        </div>
      )}
    </CargoItemsField>
  );
}
