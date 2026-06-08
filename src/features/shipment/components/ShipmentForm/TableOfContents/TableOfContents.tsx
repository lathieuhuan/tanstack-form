import { useTranslation } from "react-i18next";

import { SECTION_ID } from "../constants";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/Card";
import { CargoMenu } from "./CargoMenu";
import { ContentLink } from "./ContentLink";

export function TableOfContents() {
  const { t } = useTranslation(["shipment"]);

  return (
    <Card size="sm">
      <CardHeader>
        <CardTitle className="text-base">
          {t("shipment:SHIPMENT_FORM_SECTION.TABLE_OF_CONTENTS")}
        </CardTitle>
      </CardHeader>

      <CardContent>
        <ul className="space-y-1">
          <li>
            <ContentLink href={SECTION_ID.HEADER} className="font-semibold">
              {t("shipment:SHIPMENT_FORM_SECTION.HEADER")}
            </ContentLink>
          </li>
          <li>
            <CargoMenu />
          </li>
        </ul>
      </CardContent>
    </Card>
  );
}
