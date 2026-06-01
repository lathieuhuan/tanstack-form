import "i18next";

import type common from "../../public/locales/en/common.json";
import type shipment from "../../public/locales/en/shipment.json";

declare module "i18next" {
  interface CustomTypeOptions {
    defaultNS: ["common"];
    resources: {
      common: typeof common;
      shipment: typeof shipment;
    };
  }
}
