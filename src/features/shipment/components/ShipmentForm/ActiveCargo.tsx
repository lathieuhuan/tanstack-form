import { Trash2 } from "lucide-react";
import { useTranslation } from "react-i18next";

import { SECTION_ID } from "./constants";

import { Button } from "@/components/Button";
import { Card, CardAction, CardContent, CardHeader, CardTitle } from "@/components/Card";
import { FormError } from "@/components/form";
import { Tooltip } from "@/components/Tooltip";
import { CargoItem } from "./components/CargoItem";
import { CargoItemsField } from "./components/CargoItemsField";

export function ActiveCargo() {
  const { t } = useTranslation(["shipment", "common"]);

  return (
    <CargoItemsField>
      {(field, { activeIndex, cargoCount }, { addCargo, removeCargo }) => {
        const noCargoSelected = activeIndex === -1;

        if (cargoCount === 0 || noCargoSelected) {
          return (
            <Card id={SECTION_ID.CARGO}>
              <CardHeader>
                <CardTitle>{t("shipment:SHIPMENT_FORM_SECTION.CARGO")}</CardTitle>
              </CardHeader>

              <CardContent className="flex flex-col items-center justify-center gap-2">
                <p className="text-center text-gray-500">
                  {noCargoSelected ? t("shipment:CARGO_SELECT_PROMPT") : t("shipment:CARGO_EMPTY")}
                </p>

                <Button hidden={noCargoSelected} onClick={addCargo}>
                  {t("common:ACTION.ADD")}
                </Button>

                <FormError errors={field.state.meta.errors} />
              </CardContent>
            </Card>
          );
        }

        return (
          <Card id={SECTION_ID.CARGO}>
            <CardHeader className="flex justify-between items-center">
              <CardTitle>
                {t("shipment:CARGO")} {field.state.value.at(activeIndex)?.id}
              </CardTitle>

              <CardAction className="flex gap-2">
                <Tooltip title={t("common:ACTION.REMOVE")}>
                  <Button
                    variant="destructive"
                    size="icon-sm"
                    onClick={() => removeCargo(activeIndex)}
                  >
                    <Trash2 />
                  </Button>
                </Tooltip>
              </CardAction>
            </CardHeader>

            <CardContent>
              <CargoItem index={activeIndex} />
            </CardContent>
          </Card>
        );
      }}
    </CargoItemsField>
  );
}
