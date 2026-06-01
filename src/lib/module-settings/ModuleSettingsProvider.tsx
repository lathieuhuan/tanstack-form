import type { FlatNamespace } from "i18next";
import { ModuleSettingsContext } from "./context";

type ModuleSettingsProviderProps = {
  children: React.ReactNode;
  localeNs: FlatNamespace[];
};

export const ModuleSettingsProvider = ({
  children,
  localeNs,
}: ModuleSettingsProviderProps) => {
  return (
    <ModuleSettingsContext.Provider value={{ localeNs }}>
      {children}
    </ModuleSettingsContext.Provider>
  );
};
