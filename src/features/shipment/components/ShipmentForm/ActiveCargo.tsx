import { Plus, Trash2 } from "lucide-react";
import { useTranslation } from "react-i18next";

import { DEFAULT_CARGO_ITEM, SECTION_ID } from "./constants";
import { useFormMeta } from "./hooks/useFormMeta";
import { cargoItemSchema } from "./schema";

import { Button } from "@/components/Button";
import { Card, CardAction, CardContent, CardHeader, CardTitle } from "@/components/Card";
import { FormError } from "@/components/form";
import { Tooltip } from "@/components/Tooltip";
import { CargoItem } from "./components/CargoItem";

export function ActiveCargo() {
  const { t } = useTranslation(["shipment", "common"]);
  const { state: activeIndex, form, setMeta } = useFormMeta((meta) => meta.activeCargoIndex);
  const { AppField, FormGroup } = form;

  const noCargoSelected = activeIndex === -1;

  return (
    <AppField name="cargoItems" mode="array">
      {(field) => {
        const cargoCount = field.state.value.length;

        const handleAddCargo = () => {
          field.pushValue(DEFAULT_CARGO_ITEM);
          setMeta("activeCargoIndex", cargoCount);
        };

        const handleDeleteCargo = () => {
          const newIndex = Math.max(0, Math.min(activeIndex, cargoCount - 2));

          field.removeValue(activeIndex);
          setMeta("activeCargoIndex", newIndex);
        };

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

                <Button hidden={noCargoSelected} onClick={handleAddCargo}>
                  {t("common:ACTION.ADD")}
                </Button>

                <FormError errors={field.state.meta.errors} />
              </CardContent>
            </Card>
          );
        }

        return (
          <FormGroup
            name={`cargoItems[${activeIndex}]`}
            validators={{ onChange: cargoItemSchema }}
            onGroupSubmit={handleAddCargo}
          >
            {(formGroup) => (
              <Card id={SECTION_ID.CARGO}>
                <CardHeader className="flex justify-between items-center">
                  <CardTitle>{t("shipment:CARGO_TITLE", { index: activeIndex + 1 })}</CardTitle>

                  <CardAction className="flex gap-2">
                    <Tooltip title={t("common:ACTION.ADD")}>
                      <Button
                        variant="default"
                        size="icon-sm"
                        onClick={() => formGroup.handleSubmit()}
                      >
                        <Plus />
                      </Button>
                    </Tooltip>

                    <Tooltip title={t("common:ACTION.REMOVE")}>
                      <Button variant="destructive" size="icon-sm" onClick={handleDeleteCargo}>
                        <Trash2 />
                      </Button>
                    </Tooltip>
                  </CardAction>
                </CardHeader>

                <CardContent>
                  <CargoItem index={activeIndex} />
                </CardContent>
              </Card>
            )}
          </FormGroup>
        );
      }}
    </AppField>
  );
}
