import { useTranslation } from "react-i18next";

import type { SelectOption } from "@/components/Select";
import { EDimensionUnit } from "../constants";

export const useDimensionUnitOptions = () => {
  const { t } = useTranslation(["shipment"]);

  return Object.values(EDimensionUnit).map<SelectOption<EDimensionUnit>>((unit) => ({
    label: t(`shipment:${unit}`),
    value: unit,
  }));
};
