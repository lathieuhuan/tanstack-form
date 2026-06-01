import { useTranslation } from "react-i18next";

import type { SelectOption } from "@/components/Select";
import { EModeOfTransport } from "../schema";

export const useTransportModeOptions = () => {
  const { t } = useTranslation(["shipment"]);

  return Object.values(EModeOfTransport).map<SelectOption<EModeOfTransport>>(
    (mode) => ({
      label: t(`shipment:${mode}`),
      value: mode,
    }),
  );
};
