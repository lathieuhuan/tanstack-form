import { useStore, type DeepKeys, type DeepValue, type Updater } from "@tanstack/react-form";

import { useFormContext } from "../context";
import type { FormMeta } from "../schema";

type SetMetaFn = <TField extends DeepKeys<FormMeta>>(
  field: TField,
  updater: Updater<DeepValue<FormMeta, `${TField}`>>,
) => void;

type UseFormMetaReturn<T = FormMeta> = {
  state: T;
  form: ReturnType<typeof useFormContext>;
  setMeta: SetMetaFn;
};

export function useFormMeta<T>(selector: (meta: FormMeta) => T): UseFormMetaReturn<T>;
export function useFormMeta(): UseFormMetaReturn<FormMeta>;
export function useFormMeta<T>(selector?: (meta: FormMeta) => T) {
  const form = useFormContext();

  function setMeta<TField extends DeepKeys<FormMeta>>(
    field: TField,
    updater: Updater<DeepValue<FormMeta, `${TField}`>>,
  ) {
    form.setFieldValue(`formMeta.${field}`, updater as never);
  }

  return {
    state: useStore(form.store, (state) => {
      const { formMeta } = state.values;
      return selector ? selector(formMeta) : formMeta;
    }),
    form,
    setMeta,
  };
}
