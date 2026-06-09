import { Plus } from "lucide-react";
import { useTranslation } from "react-i18next";

import { useFormContext } from "../context";

import { Button } from "@/components/Button";
import { Tooltip } from "@/components/Tooltip";

type AddMoreButtonProps = {
  activeCargoIndex: number;
  onAddCargo?: () => void;
};

export function AddMoreButton({ activeCargoIndex, onAddCargo }: AddMoreButtonProps) {
  const { t } = useTranslation(["common"]);
  const { FormGroup } = useFormContext();

  return (
    <FormGroup name={`cargoItems[${activeCargoIndex}]`}>
      {(field) => (
        <Tooltip title={t("common:ACTION.ADD")}>
          <Button
            variant="default"
            size="icon-sm"
            onClick={() => {
              field.handleSubmit();
              onAddCargo?.();
            }}
          >
            <Plus />
          </Button>
        </Tooltip>
      )}
    </FormGroup>
  );
}
