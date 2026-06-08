import { createFormHook, createFormHookContexts, formOptions } from "@tanstack/react-form";

import { SubmitButton } from "@/components/form";
import { DEFAULT_VALUES } from "./constants";
import { schema } from "./schema";

const { fieldContext, formContext, useFieldContext } = createFormHookContexts();

const { useAppForm, useTypedAppFormContext } = createFormHook({
  fieldComponents: {},
  formComponents: {
    SubmitButton,
  },
  fieldContext,
  formContext,
});

export const formOpts = formOptions({
  defaultValues: DEFAULT_VALUES,
  validators: {
    onChange: schema,
  },
  // validationLogic: revalidateLogic({
  //   mode: 'blur',
  //   modeAfterSubmission: 'change',
  // }),
  // validators: {
  //   onDynamic: schema,
  // },
});

export const useForm = useAppForm;

export const useFormContext = () => {
  return useTypedAppFormContext(formOpts);
};

export { useFieldContext };
