import type { FlatNamespace } from "i18next";
import { createContext, useContext } from "react";

type ModuleSettingsContextState = {
  localeNs: FlatNamespace[];
};

export const ModuleSettingsContext = createContext<ModuleSettingsContextState>({
  localeNs: ["common"],
});

export const useModuleSettings = () => {
  return useContext(ModuleSettingsContext);
};
