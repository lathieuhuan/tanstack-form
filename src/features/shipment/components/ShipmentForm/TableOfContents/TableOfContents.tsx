import { useTranslation } from "react-i18next";

import { SECTION_ID } from "../constants";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/Card";
import { CargoMenu } from "./CargoMenu";
import { ContentItem } from "./ContentItem";

export function TableOfContents() {
  const { t } = useTranslation(["shipment"]);

  const scrollToSection = (sectionId: string) => {
    const el = document.getElementById(sectionId);
    if (!el) return;

    const rect = el.getBoundingClientRect();
    const viewHeight = window.innerHeight || document.documentElement.clientHeight;
    const viewWidth = window.innerWidth || document.documentElement.clientWidth;

    // Check if the section is already in view
    if (rect.top >= 0 && rect.left >= 0 && rect.bottom <= viewHeight && rect.right <= viewWidth) {
      return;
    }

    el.scrollIntoView({ behavior: "smooth" });
  };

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
            <ContentItem
              className="font-semibold"
              onClick={() => scrollToSection(SECTION_ID.HEADER)}
            >
              {t("shipment:SHIPMENT_FORM_SECTION.HEADER")}
            </ContentItem>
          </li>
          <li>
            <CargoMenu onClickCargo={() => scrollToSection(SECTION_ID.CARGO)} />
          </li>
          <li>
            <ContentItem
              className="font-semibold"
              onClick={() => scrollToSection(SECTION_ID.ROUTING_LEGS)}
            >
              {t("shipment:SHIPMENT_FORM_SECTION.ROUTING_LEGS")}
            </ContentItem>
          </li>
        </ul>
      </CardContent>
    </Card>
  );
}
