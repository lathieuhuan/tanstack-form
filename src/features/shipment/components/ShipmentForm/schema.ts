import z from "zod";

import { customZodMessage } from "@/utils/error";
import { optionalEnum, positiveNumber } from "@/utils/zod";
import { EDimensionUnit, EIncoterms, EModeOfTransport, ERRORS, EWeightUnit } from "./constants";

const dimensionsSchema = z.object({
  length: positiveNumber(),
  width: positiveNumber(),
  height: positiveNumber(),
  unit: z.enum(EDimensionUnit),
});

const weightSchema = z.object({
  value: positiveNumber(),
  unit: z.enum(EWeightUnit),
});

const shipmentHeaderSchema = z.object({
  referenceId: z.string().min(1),
  modeOfTransport: optionalEnum(EModeOfTransport),
  incoterms: optionalEnum(EIncoterms),
});

export const cargoItemSchema = z.object({
  id: z.string(),
  description: z.string().min(1),
  quantity: positiveNumber(),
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
  locationId: z.string().min(1),
  carrier: z.string().min(1),
});

const cargoItemsMeta = z.object({
  visitedIds: z.array(z.string()),
  /** util for generating new cargo item id */
  nextIdNumber: z.number(),
  activeIndex: z.number().min(0),
});

export const schema = z
  .object({
    header: shipmentHeaderSchema,
    cargoItemsMeta,
    cargoItems: z.array(cargoItemSchema).min(1, {
      error: customZodMessage(ERRORS.TOO_FEW_CARGO_ITEMS),
    }),
    hazardousDeclaration: hazardousDeclarationSchema.nullable(),
    routingLegs: z.array(routingLegSchema).min(2, {
      error: customZodMessage(ERRORS.INCORRECT_ROUTING_LEGS),
    }),
  })
  .superRefine(({ cargoItems, hazardousDeclaration }, ctx) => {
    if (cargoItems.some((cargo) => cargo.isHazardous) && hazardousDeclaration == null) {
      ctx.addIssue({
        code: "custom",
        message: customZodMessage(ERRORS.HAZARDOUS_DECLARATION_REQUIRED),
        path: ["hazardousDeclaration"],
      });
    }
  });

export type ShipmentHeaderType = z.infer<typeof shipmentHeaderSchema>;

export type CargoItemsMeta = z.infer<typeof cargoItemsMeta>;

export type CargoItemType = z.input<typeof cargoItemSchema>;

export type RoutingLegType = z.input<typeof routingLegSchema>;

export type ShipmentFormInputs = z.input<typeof schema>;

export type ShipmentFormValues = z.output<typeof schema>;
