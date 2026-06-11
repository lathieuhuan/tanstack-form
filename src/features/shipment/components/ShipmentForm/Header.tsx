import { useTranslation } from "react-i18next";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/Card";
import { FormField } from "@/components/form";
import { Input } from "@/components/Input";
import { Select } from "@/components/Select";

import { SECTION_ID } from "./constants";
import { useFormContext } from "./context";
import { useIncotermsOptions } from "./hooks/useIncotermsOptions";
import { useTransportModeOptions } from "./hooks/useTransportModeOptions";

export function Header() {
  const { t } = useTranslation(["shipment"]);
  const { AppField } = useFormContext();

  const transportModeOptions = useTransportModeOptions();
  const incotermsOptions = useIncotermsOptions();

  return (
    <Card id={SECTION_ID.HEADER}>
      <CardHeader>
        <CardTitle>{t("shipment:SHIPMENT_FORM_SECTION.HEADER")}</CardTitle>
      </CardHeader>

      <CardContent className="grid grid-cols-3 gap-4">
        <AppField
          name="header.referenceId"
          children={(field) => (
            <FormField field={field} label={t("shipment:REFERENCE_ID")} required defaultValue="">
              <Input />
            </FormField>
          )}
        />
        <AppField
          name="header.modeOfTransport"
          children={(field) => (
            <FormField field={field} label={t("shipment:MODE_OF_TRANSPORT")} required>
              <Select options={transportModeOptions} />
            </FormField>
          )}
        />
        <AppField
          name="header.incoterms"
          children={(field) => (
            <FormField field={field} label={t("shipment:INCOTERMS")} required>
              <Select options={incotermsOptions} />
            </FormField>
          )}
        />
      </CardContent>
    </Card>
  );
}
