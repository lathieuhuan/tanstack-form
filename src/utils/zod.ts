import z, { ZodEnum, ZodOptional, ZodPipe } from "zod";
import type { $ZodEnumParams } from "zod/v4/core";

export const positiveNumber = z.number().optional().pipe(z.number().min(1));

export function optionalEnum<const T extends Readonly<Record<string, string | number>>>(
  entries: T,
  params?: string | $ZodEnumParams,
): ZodPipe<ZodOptional<ZodEnum<T>>, ZodEnum<T>> {
  return z.enum(entries, params).optional().pipe(z.enum(entries));
}
