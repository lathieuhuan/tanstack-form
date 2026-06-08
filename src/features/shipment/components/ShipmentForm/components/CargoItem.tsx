import { useTranslation } from "react-i18next";

import { useFormContext } from "../context";
import { useDimensionUnitOptions } from "../hooks/useDimensionUnitOptions";
import { useWeightUnitOptions } from "../hooks/useWeightUnitOptions";

import { Checkbox } from "@/components/Checkbox";
import { FormField } from "@/components/form";
import { Input } from "@/components/Input";
import { InputNumber } from "@/components/InputNumber";
import { Select } from "@/components/Select";

type CargoItemProps = {
  index: number;
};

export function CargoItem({ index }: CargoItemProps) {
  const { t } = useTranslation(["shipment"]);
  const { AppField } = useFormContext();

  const dimensionUnitOptions = useDimensionUnitOptions();
  const weightUnitOptions = useWeightUnitOptions();

  return (
    <div className="space-y-4">
      <div className="grid grid-cols-3 gap-4">
        <AppField
          name={`cargoItems[${index}].description`}
          children={(field) => (
            <FormField field={field} label={t("shipment:DESCRIPTION")} className="col-span-2">
              <Input />
            </FormField>
          )}
        />
        <AppField
          name={`cargoItems[${index}].quantity`}
          children={(field) => (
            <FormField field={field} label={t("shipment:QUANTITY")}>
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

      <fieldset>
        <legend className="text-lg font-semibold">{t("shipment:DIMENSIONS")}</legend>

        <AppField
          name={`cargoItems[${index}].dimensions.length`}
          children={(field) => (
            <FormField field={field} label={t("shipment:LENGTH")}>
              <InputNumber />
            </FormField>
          )}
        />
        <AppField
          name={`cargoItems[${index}].dimensions.width`}
          children={(field) => (
            <FormField field={field} label={t("shipment:WIDTH")}>
              <InputNumber />
            </FormField>
          )}
        />
        <AppField
          name={`cargoItems[${index}].dimensions.height`}
          children={(field) => (
            <FormField field={field} label={t("shipment:HEIGHT")}>
              <InputNumber />
            </FormField>
          )}
        />

        <AppField
          name={`cargoItems[${index}].dimensions.unit`}
          children={(field) => (
            <FormField field={field} label={t("shipment:UNIT")}>
              <Select options={dimensionUnitOptions} />
            </FormField>
          )}
        />
      </fieldset>

      {/* <div className="h-px bg-gray-300" />

      <div className="text-lg font-semibold">{t("shipment:DIMENSIONS")}</div> */}

      {/* <AppField
        name={`cargoItems[${index}].dimensions.length`}
        children={(field) => (
          <FormField field={field} label={t("shipment:LENGTH")}>
            <InputNumber />
          </FormField>
        )}
      />
      <AppField
        name={`cargoItems[${index}].dimensions.width`}
        children={(field) => (
          <FormField field={field} label={t("shipment:WIDTH")}>
            <InputNumber />
          </FormField>
        )}
      />
      <AppField
        name={`cargoItems[${index}].dimensions.height`}
        children={(field) => (
          <FormField field={field} label={t("shipment:HEIGHT")}>
            <InputNumber />
          </FormField>
        )}
      />

      <AppField
        name={`cargoItems[${index}].dimensions.unit`}
        children={(field) => (
          <FormField field={field} label={t("shipment:UNIT")}>
            <Select options={dimensionUnitOptions} />
          </FormField>
        )}
      />
      <div className="col-span-2" /> */}

      <div className="col-span-3 h-px bg-gray-300" />

      <div className="col-span-3 text-lg font-semibold">{t("shipment:WEIGHT")}</div>

      <AppField
        name={`cargoItems[${index}].weight.value`}
        children={(field) => (
          <FormField field={field} label={t("shipment:VALUE")}>
            <InputNumber />
          </FormField>
        )}
      />
      <AppField
        name={`cargoItems[${index}].weight.unit`}
        children={(field) => (
          <FormField field={field} label={t("shipment:UNIT")}>
            <Select options={weightUnitOptions} />
          </FormField>
        )}
      />
    </div>
  );
}
