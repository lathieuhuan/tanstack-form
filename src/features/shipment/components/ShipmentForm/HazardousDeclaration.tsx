import { useTranslation } from "react-i18next";

import { useFormContext } from "./context";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/Card";
import { FormField } from "@/components/form";
import { Input } from "@/components/Input";

export function HazardousDeclaration() {
  const { t } = useTranslation(["shipment"]);
  const { AppField } = useFormContext();

  return (
    <Card>
      <CardHeader>
        <CardTitle>{t("shipment:HAZARDOUS_DECLARATION")}</CardTitle>
      </CardHeader>

      <CardContent className="space-y-4">
        <AppField
          name="hazardousDeclaration.emergencyContactName"
          children={(field) => (
            <FormField field={field} label="Emergency Contact Name">
              <Input />
            </FormField>
          )}
        />
        <AppField
          name="hazardousDeclaration.emergencyPhone"
          children={(field) => (
            <FormField field={field} label="Emergency Phone">
              <Input />
            </FormField>
          )}
        />
        <AppField
          name="hazardousDeclaration.unNumber"
          children={(field) => (
            <FormField field={field} label="UN Number">
              <Input />
            </FormField>
          )}
        />
      </CardContent>
    </Card>
  );
}
