import { useStore } from "@tanstack/react-form";
import { Plus } from "lucide-react";
import { useRef, useState } from "react";
import { toast } from "sonner";

import { DEFAULT_ROUTING_LEG } from "../constants";
import { useFormMeta } from "../hooks/useFormMeta";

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
import { RoutingLeg } from "./RoutingLeg";

export function RoutingLegs() {
  const { state: currentIndex, setMeta, form } = useFormMeta((meta) => meta.currentRoutingLegIndex);
  const { AppField, FormGroup, setFieldValue } = form;

  const modeOfTransport = useStore(form.store, (state) => state.values.header.modeOfTransport);

  const [dialogOpen, setDialogOpen] = useState(false);
  const removedIndex = useRef(-1);

  const handleRemoveRoutingLeg = () => {
    if (removedIndex.current === -1) return;

    setFieldValue("routingLegs", (legs) => legs.slice(0, removedIndex.current));
  };

  return (
    <>
      <AppField
        name="routingLegs"
        mode="array"
        children={(field) => (
          <Card>
            <CardHeader>
              <CardTitle>Routing Legs</CardTitle>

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
                    removable={array.length > 1}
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

                <FormGroup
                  name={`routingLegs[${currentIndex}]`}
                  onGroupSubmit={() => {
                    field.pushValue(DEFAULT_ROUTING_LEG);
                    setMeta("currentRoutingLegIndex", currentIndex + 1);
                  }}
                  onGroupSubmitInvalid={() => {
                    toast.warning("Please complete the previous routing leg");
                  }}
                >
                  {(currentLeg) => (
                    <TimelineItem
                      dot={
                        <Button size="icon-xs" onClick={currentLeg.handleSubmit}>
                          <Plus />
                        </Button>
                      }
                    />
                  )}
                </FormGroup>
              </Timeline>
            </CardContent>
          </Card>
        )}
      />

      <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Caution: Remove Routing Leg</DialogTitle>
            <DialogDescription>
              Remove this routing leg will remove all routing legs come after it. This action is
              irreversible.
            </DialogDescription>
          </DialogHeader>

          <DialogFooter>
            <DialogClose render={<Button variant="outline">Cancel</Button>} />
            <Button variant="destructive" onClick={handleRemoveRoutingLeg}>
              Proceed
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </>
  );
}
