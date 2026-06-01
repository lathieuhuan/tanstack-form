import { useTranslation } from "react-i18next";

import type { SelectOption } from "@/components/Select";
import { ERoutingLegType } from "../schema";

export const useRoutingLegTypeOptions = () => {
  const { t } = useTranslation(["shipment"]);

  return Object.values(ERoutingLegType).map<SelectOption<ERoutingLegType>>(
    (type) => ({
      label: t(`shipment:${type}`),
      value: type,
    }),
  );
};
