import type { ParseKeys } from "i18next";
import { type CargoItemSchema, type FormInputs } from "./schema";

export enum EModeOfTransport {
  AIR = "AIR",
  SEA = "SEA",
  ROAD = "ROAD",
  RAIL = "RAIL",
}

export enum EDimensionUnit {
  CM = "CM",
  IN = "IN",
}

export enum EWeightUnit {
  KG = "KG",
  LB = "LB",
}

export enum EIncoterms {
  DDP = "DDP",
  DAP = "DAP",
  FOB = "FOB",
  CIF = "CIF",
  EXW = "EXW",
}

export enum ERoutingLegType {
  PICKUP = "PICKUP",
  MAIN_TRANSIT = "MAIN_TRANSIT",
  DELIVERY = "DELIVERY",
}

export const SECTION_ID = {
  HEADER: "shipment-header",
  CARGO: "shipment-cargo",
};

export const ERRORS = {
  TOO_FEW_CARGO_ITEMS: "shipment:ERRORS.TOO_FEW_CARGO_ITEMS",
} as const satisfies Record<string, ParseKeys<["shipment"]>>;

export const DEFAULT_CARGO_ITEM: CargoItemSchema = {
  description: "",
  quantity: 0,
  dimensions: {
    length: null,
    width: 0,
    height: 0,
    unit: EDimensionUnit.CM,
  },
  weight: {
    value: 0,
    unit: EWeightUnit.KG,
  },
  isHazardous: false,
};

export const DEFAULT_VALUES: FormInputs = {
  formMeta: {
    activeCargoIndex: 0,
  },
  header: {
    referenceId: "",
    modeOfTransport: EModeOfTransport.ROAD,
    incoterms: EIncoterms.DDP,
  },
  cargoItems: [DEFAULT_CARGO_ITEM],
  hazardousDeclaration: null,
  routingLegs: [
    {
      type: ERoutingLegType.PICKUP,
      locationId: "",
      carrier: "",
    },
  ],
  totals: {
    totalActualWeight: 0,
    totalVolume: 0,
    chargeableWeight: 0,
  },
};
