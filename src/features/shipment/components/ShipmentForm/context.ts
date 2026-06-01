import { createFormHook, createFormHookContexts, formOptions } from "@tanstack/react-form";

import { SubmitButton } from "@/components/form";
import {
  EDimensionUnit,
  EIncoterms,
  EModeOfTransport,
  ERoutingLegType,
  EWeightUnit,
  schema,
  type CargoItemSchema,
  type FormValues,
} from "./schema";

const { fieldContext, formContext, useFieldContext } = createFormHookContexts();

const { useAppForm, useTypedAppFormContext } = createFormHook({
  fieldComponents: {},
  formComponents: {
    SubmitButton,
  },
  fieldContext,
  formContext,
});

export const DEFAULT_CARGO_ITEM: CargoItemSchema = {
  description: "",
  quantity: 0,
  dimensions: {
    length: 0,
    width: 0,
    height: 0,
    unit: EDimensionUnit.CM,
  },
  weight: {
    value: 0,
    unit: EWeightUnit.KG,
  },
  isHazardous: false,
};

export const DEFAULT_VALUES: FormValues = {
  formMeta: {
    activeCargoIndex: 0,
  },
  header: {
    referenceId: "",
    modeOfTransport: EModeOfTransport.ROAD,
    incoterms: EIncoterms.DDP,
  },
  cargoItems: [DEFAULT_CARGO_ITEM],
  hazardousDeclaration: null,
  routingLegs: [
    {
      type: ERoutingLegType.PICKUP,
      locationId: "",
      carrier: "",
    },
  ],
  totals: {
    totalActualWeight: 0,
    totalVolume: 0,
    chargeableWeight: 0,
  },
};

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
