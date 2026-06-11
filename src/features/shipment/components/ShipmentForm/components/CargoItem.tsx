import { useTranslation } from "react-i18next";

import { useFormContext } from "../context";
import { useDimensionUnitOptions } from "../hooks/useDimensionUnitOptions";
import { useWeightUnitOptions } from "../hooks/useWeightUnitOptions";

import { Checkbox } from "@/components/Checkbox";
import { FormField } from "@/components/form";
import { Input } from "@/components/Input";
import { InputNumber } from "@/components/InputNumber";
import { Select } from "@/components/Select";
import { FieldGroup, FieldLegend, FieldSeparator, FieldSet } from "@/components/Field";

type CargoItemProps = {
  index: number;
};

export function CargoItem({ index }: CargoItemProps) {
  const { t } = useTranslation(["shipment"]);
  const { AppField } = useFormContext();

  const dimensionUnitOptions = useDimensionUnitOptions();
  const weightUnitOptions = useWeightUnitOptions();

  return (
    <FieldGroup>
      <div className="grid grid-cols-3 gap-4">
        <AppField
          name={`cargoItems[${index}].description`}
          children={(field) => (
            <FormField
              field={field}
              label={t("shipment:DESCRIPTION")}
              required
              className="col-span-2"
            >
              <Input />
            </FormField>
          )}
        />
        <AppField
          name={`cargoItems[${index}].quantity`}
          children={(field) => (
            <FormField field={field} label={t("shipment:QUANTITY")} required>
              <InputNumber />
            </FormField>
          )}
        />

        <AppField
          name={`cargoItems[${index}].isHazardous`}
          children={(field) => (
            <div className="mt-2">
              <label className="h-full flex items-center gap-2">
                <Checkbox
                  id={field.name}
                  name={field.name}
                  checked={field.state.value}
                  onCheckedChange={field.handleChange}
                />
                <span>{t("shipment:HAZARDOUS")}</span>
              </label>
            </div>
          )}
        />
      </div>

      <FieldSeparator />

      <FieldSet>
        <FieldLegend>{t("shipment:DIMENSIONS")}</FieldLegend>

        <div className="grid grid-cols-4 gap-4">
          <AppField
            name={`cargoItems[${index}].dimensions.length`}
            children={(field) => (
              <FormField field={field} label={t("shipment:LENGTH")} required>
                <InputNumber />
              </FormField>
            )}
          />
          <AppField
            name={`cargoItems[${index}].dimensions.width`}
            children={(field) => (
              <FormField field={field} label={t("shipment:WIDTH")} required>
                <InputNumber />
              </FormField>
            )}
          />
          <AppField
            name={`cargoItems[${index}].dimensions.height`}
            children={(field) => (
              <FormField field={field} label={t("shipment:HEIGHT")} required>
                <InputNumber />
              </FormField>
            )}
          />

          <AppField
            name={`cargoItems[${index}].dimensions.unit`}
            children={(field) => (
              <FormField field={field} label={t("shipment:UNIT")} required>
                <Select options={dimensionUnitOptions} />
              </FormField>
            )}
          />
        </div>
      </FieldSet>

      <FieldSeparator />

      <FieldSet>
        <FieldLegend>{t("shipment:WEIGHT")}</FieldLegend>

        <div className="grid grid-cols-4 gap-4">
          <AppField
            name={`cargoItems[${index}].weight.value`}
            children={(field) => (
              <FormField field={field} label={t("shipment:VALUE")} required>
                <InputNumber />
              </FormField>
            )}
          />
          <AppField
            name={`cargoItems[${index}].weight.unit`}
            children={(field) => (
              <FormField field={field} label={t("shipment:UNIT")} required>
                <Select options={weightUnitOptions} />
              </FormField>
            )}
          />
        </div>
      </FieldSet>
    </FieldGroup>
  );
}
