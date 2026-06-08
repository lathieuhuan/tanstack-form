import { useTranslation } from "react-i18next";

import type { SelectOption } from "@/components/Select";
import { EWeightUnit } from "../constants";

export const useWeightUnitOptions = () => {
  const { t } = useTranslation(["shipment"]);

  return Object.values(EWeightUnit).map<SelectOption<EWeightUnit>>((unit) => ({
    label: t(`shipment:${unit}`),
    value: unit,
  }));
};
