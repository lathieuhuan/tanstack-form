import type { TFunctionNonStrict } from "i18next";
import { useTranslation } from "react-i18next";

import { useModuleSettings } from "@/lib/module-settings";
import { parseError } from "@/utils/error";

export function useFieldError(errors: unknown[]): string | undefined {
  const { localeNs } = useModuleSettings();
  const t = useTranslation(["common", ...localeNs]).t as TFunctionNonStrict<typeof localeNs>;

  if (errors.length === 0) {
    return undefined;
  }

  const error = errors.at(0);
  const { message, meta } = parseError(error);

  return t(message, { ...meta });
}
