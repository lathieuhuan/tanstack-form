import type { ParseKeys } from "i18next";

export const SECTION_ID = {
  HEADER: "shipment-header",
  CARGO: "shipment-cargo",
};

export const ERRORS = {
  TOO_FEW_CARGO_ITEMS: "shipment:ERRORS.TOO_FEW_CARGO_ITEMS",
} as const satisfies Record<string, ParseKeys<["shipment"]>>;
