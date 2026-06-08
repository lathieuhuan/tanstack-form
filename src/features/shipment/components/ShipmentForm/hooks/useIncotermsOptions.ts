import type { SelectOption } from "@/components/Select";
import { EIncoterms } from "../constants";

export const useIncotermsOptions = () => {
  return Object.values(EIncoterms).map<SelectOption<EIncoterms>>((incoterm) => ({
    label: incoterm,
    value: incoterm,
  }));
};
