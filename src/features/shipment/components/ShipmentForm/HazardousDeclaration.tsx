import { useTranslation } from "react-i18next";

import { useFormContext } from "./context";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/Card";
import { FormField } from "@/components/form";
import { Input } from "@/components/Input";
import { useStore } from "@tanstack/react-form";
import { FieldSet } from "@/components/Field";

export function HazardousDeclaration() {
  const { t } = useTranslation(["shipment"]);
  const { AppField, store } = useFormContext();

  const hasHazardousCargo = useStore(store, (state) =>
    state.values.cargoItems.some((cargo) => cargo.isHazardous),
  );

  return (
    <Card>
      <CardHeader>
        <CardTitle>
          {t("shipment:SHIPMENT_FORM_SECTION.HAZARDOUS_DECLARATION")}
          {hasHazardousCargo && <span className="text-destructive">*</span>}
        </CardTitle>
      </CardHeader>

      <CardContent className="space-y-4">
        <FieldSet disabled={!hasHazardousCargo}>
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
        </FieldSet>
      </CardContent>
    </Card>
  );
}
