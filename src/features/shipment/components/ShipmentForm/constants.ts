import type { ParseKeys } from "i18next";
import { type CargoItemType, type FormInputs, type RoutingLegType } from "./schema";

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

export const SECTION_ID = {
  HEADER: "shipment-header",
  CARGO: "shipment-cargo",
};

export const ERRORS = {
  TOO_FEW_CARGO_ITEMS: "shipment:ERRORS.TOO_FEW_CARGO_ITEMS",
  INCORRECT_ROUTING_LEGS: "shipment:ERRORS.INCORRECT_ROUTING_LEGS",
} as const satisfies Record<string, ParseKeys<["shipment"]>>;

export const DEFAULT_CARGO_ITEM: CargoItemType = {
  description: "",
  quantity: null,
  dimensions: {
    length: null,
    width: null,
    height: null,
    unit: EDimensionUnit.CM,
  },
  weight: {
    value: null,
    unit: EWeightUnit.KG,
  },
  isHazardous: false,
};

export const DEFAULT_ROUTING_LEG: RoutingLegType = {
  locationId: "",
  carrier: "",
};

export const DEFAULT_VALUES: FormInputs = {
  formMeta: {
    activeCargoIndex: 0,
    currentRoutingLegIndex: 0,
  },
  header: {
    referenceId: "",
    modeOfTransport: EModeOfTransport.ROAD,
    incoterms: EIncoterms.DDP,
  },
  cargoItems: [DEFAULT_CARGO_ITEM],
  hazardousDeclaration: null,
  routingLegs: [DEFAULT_ROUTING_LEG],
};
