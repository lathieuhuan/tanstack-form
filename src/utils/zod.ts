import z, { ZodEnum, ZodNumber, ZodOptional, ZodPipe } from "zod";
import type { $ZodEnumParams, $ZodNumberParams } from "zod/v4/core";

export function positiveNumber(
  params?: string | $ZodNumberParams,
): ZodPipe<ZodOptional<ZodNumber>, ZodNumber> {
  return z.number(params).optional().pipe(z.number().min(1));
}

export function optionalEnum<const T extends Readonly<Record<string, string | number>>>(
  entries: T,
  params?: string | $ZodEnumParams,
): ZodPipe<ZodOptional<ZodEnum<T>>, ZodEnum<T>> {
  return z.enum(entries, params).optional().pipe(z.enum(entries));
}
