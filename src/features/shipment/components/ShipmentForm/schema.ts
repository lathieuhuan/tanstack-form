import z from "zod";
import { ERRORS } from "./config";
import { customZodMessage } from "@/utils/error";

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

const dimensionsSchema = z.object({
  length: z.number().min(0),
  width: z.number().min(0),
  height: z.number().min(0),
  unit: z.enum(EDimensionUnit),
});

const weightSchema = z.object({
  value: z.number().min(0),
  unit: z.enum(EWeightUnit),
});

const shipmentHeaderSchema = z.object({
  referenceId: z.string().min(1),
  modeOfTransport: z.enum(EModeOfTransport),
  incoterms: z.enum(EIncoterms),
});

export const cargoItemSchema = z.object({
  // id: z.string().min(1),
  description: z.string().min(1),
  quantity: z.number().int().min(1),
  dimensions: dimensionsSchema,
  weight: weightSchema,
  isHazardous: z.boolean(),
});

const hazardousDeclarationSchema = z.object({
  emergencyContactName: z.string().min(1),
  emergencyPhone: z.string().min(1),
  unNumber: z.string().min(1),
});

const routingLegSchema = z.object({
  type: z.enum(ERoutingLegType),
  locationId: z.string().min(1),
  carrier: z.string().min(1),
});

const totalsSchema = z.object({
  totalActualWeight: z.number().min(0),
  totalVolume: z.number().min(0),
  chargeableWeight: z.number().min(0),
});

const formMetaSchema = z.object({
  activeCargoIndex: z.number().min(0),
});

export const schema = z.object({
  formMeta: formMetaSchema,
  header: shipmentHeaderSchema,
  cargoItems: z.array(cargoItemSchema).min(1, {
    error: customZodMessage(ERRORS.TOO_FEW_CARGO_ITEMS),
  }),
  hazardousDeclaration: hazardousDeclarationSchema.nullable(),
  routingLegs: z.array(routingLegSchema).min(1),
  totals: totalsSchema,
});

export type FormMeta = z.infer<typeof formMetaSchema>;

export type CargoItemSchema = z.infer<typeof cargoItemSchema>;

export type FormValues = z.infer<typeof schema>;
