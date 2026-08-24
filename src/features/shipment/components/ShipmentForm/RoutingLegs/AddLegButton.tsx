import { Plus } from "lucide-react";
import { useTranslation } from "react-i18next";
import { toast } from "sonner";

import { Button } from "@/components/Button";
import { useFormContext } from "../context";

type AddLegButtonProps = {
  latestIndex: number;
  onAddLeg: () => void;
};

export function AddLegButton({ latestIndex, onAddLeg }: AddLegButtonProps) {
  const { t } = useTranslation("shipment");

  // return (
  //   <Button size="icon-xs" onClick={onAddLeg}>
  //     <Plus />
  //   </Button>
  // );

  const { FormGroup } = useFormContext();

  return (
    <FormGroup
      name={`routingLegs[${latestIndex}]`}
      onGroupSubmit={() => {
        onAddLeg();
      }}
      onGroupSubmitInvalid={() => {
        toast.warning(t("ALERTS.COMPLETE_ROUTING_LEG_NO_FIRST", { index: latestIndex + 1 }));
      }}
    >
      {(group) => (
        <Button size="icon-xs" onClick={group.handleSubmit}>
          <Plus />
        </Button>
      )}
    </FormGroup>
  );
}
