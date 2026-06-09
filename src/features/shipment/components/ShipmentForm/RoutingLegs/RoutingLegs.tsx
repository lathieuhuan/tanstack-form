import { useStore } from "@tanstack/react-form";
import { useRef, useState } from "react";
import { useTranslation } from "react-i18next";
import { toast } from "sonner";

import { DEFAULT_ROUTING_LEG, SECTION_ID } from "../constants";
import { useFormContext } from "../context";

import { Button } from "@/components/Button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/Card";
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/Dialog";
import { FormError } from "@/components/form";
import { Timeline, TimelineItem } from "@/components/Timeline";
import { AddLegButton } from "./AddLegButton";
import { RoutingLeg } from "./RoutingLeg";

export function RoutingLegs() {
  const { t } = useTranslation(["shipment", "common"]);
  const { AppField, setFieldValue, store } = useFormContext();

  const modeOfTransport = useStore(store, (state) => state.values.header.modeOfTransport);

  const [dialogOpen, setDialogOpen] = useState(false);
  const removedIndex = useRef(-1);

  const handleRemoveRoutingLeg = () => {
    if (removedIndex.current === -1) return;

    setFieldValue("routingLegs", (legs) => legs.slice(0, removedIndex.current));
    setDialogOpen(false);

    toast.success(t("shipment:REMOVE_ROUTING_LEG_DIALOG.SUCCESS_MESSAGE"));
  };

  return (
    <>
      <AppField
        name="routingLegs"
        mode="array"
        children={(field) => (
          <Card id={SECTION_ID.ROUTING_LEGS}>
            <CardHeader>
              <CardTitle>{t("shipment:SHIPMENT_FORM_SECTION.ROUTING_LEGS")}</CardTitle>

              {field.state.meta.isTouched && !field.state.meta.isValid && (
                <CardDescription>
                  <FormError errors={field.state.meta.errors} />
                </CardDescription>
              )}
            </CardHeader>

            <CardContent>
              <Timeline>
                {field.state.value.map((_, index, array) => (
                  <RoutingLeg
                    key={index}
                    index={index}
                    modeOfTransport={modeOfTransport}
                    removable={index !== 0 && array.length > 1}
                    onRequestRemove={() => {
                      if (index === array.length - 1) {
                        field.removeValue(index);
                        return;
                      }

                      removedIndex.current = index;
                      setDialogOpen(true);
                    }}
                  />
                ))}

                <TimelineItem
                  dot={
                    <AddLegButton
                      latestIndex={field.state.value.length - 1}
                      onAddLeg={() => field.pushValue(DEFAULT_ROUTING_LEG)}
                    />
                  }
                />
              </Timeline>
            </CardContent>
          </Card>
        )}
      />

      <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>{t("shipment:REMOVE_ROUTING_LEG_DIALOG.TITLE")}</DialogTitle>
            <DialogDescription>
              {t("shipment:REMOVE_ROUTING_LEG_DIALOG.DESCRIPTION")}
            </DialogDescription>
          </DialogHeader>

          <DialogFooter>
            <DialogClose render={<Button variant="outline">{t("common:ACTION.CANCEL")}</Button>} />

            <Button variant="destructive" onClick={handleRemoveRoutingLeg}>
              {t("shipment:REMOVE_ROUTING_LEG_DIALOG.PROCEED")}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </>
  );
}
