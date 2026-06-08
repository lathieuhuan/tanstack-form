import type { ParseKeys } from "i18next";

export const DEFAULT_ERROR = "common:ERROR" as const satisfies ParseKeys;

export const ERRORS = {
  REQUIRED: "common:ERRORS.REQUIRED",
  REQUIRED_NUMBER: "common:ERRORS.REQUIRED_NUMBER",
  NUMBER_TOO_SMALL: "common:ERRORS.NUMBER_TOO_SMALL",
  STRING_TOO_SHORT: "common:ERRORS.STRING_TOO_SHORT",
  LIST_TOO_SMALL: "common:ERRORS.LIST_TOO_SMALL",
} as const satisfies Record<string, ParseKeys>;
