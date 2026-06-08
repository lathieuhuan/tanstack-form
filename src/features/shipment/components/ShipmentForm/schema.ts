import z from "zod";
import { ERRORS } from "./constants";
import { customZodMessage } from "@/utils/error";
import {
  EDimensionUnit,
  EWeightUnit,
  EModeOfTransport,
  EIncoterms,
  ERoutingLegType,
} from "./constants";

const positiveNumberSchema = z.number().nullable().pipe(z.number().min(1));

const dimensionsSchema = z.object({
  length: positiveNumberSchema,
  width: positiveNumberSchema,
  height: positiveNumberSchema,
  unit: z.enum(EDimensionUnit),
});

const weightSchema = z.object({
  value: positiveNumberSchema,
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
  quantity: positiveNumberSchema,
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

// const totalsSchema = z.object({
//   totalActualWeight: z.number().min(0),
//   totalVolume: z.number().min(0),
//   chargeableWeight: z.number().min(0),
// });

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
});

export type FormMeta = z.infer<typeof formMetaSchema>;

export type CargoItemSchema = z.input<typeof cargoItemSchema>;

export type FormInputs = z.input<typeof schema>;

export type FormValues = z.output<typeof schema>;
