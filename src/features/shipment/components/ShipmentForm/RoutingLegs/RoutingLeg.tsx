import { Trash2 } from "lucide-react";
import { useEffect, useRef } from "react";
import { useTranslation } from "react-i18next";

import type { EModeOfTransport } from "../constants";
import { useFormContext } from "../context";

import { Button } from "@/components/Button";
import { FormField } from "@/components/form";
import {
  EventAction,
  EventContent,
  EventHeader,
  EventTitle,
  TimelineEvent,
  TimelineItem
} from "@/components/Timeline";
import { Tooltip } from "@/components/Tooltip";
import { CarrierSelect } from "../components/CarrierSelect";
import { LocationSelect } from "../components/LocationSelect";

type RoutingLegProps = {
  index: number;
  removable?: boolean;
  modeOfTransport?: EModeOfTransport;
  onRequestRemove?: () => void;
};

export function RoutingLeg({
  index,
  removable = true,
  modeOfTransport,
  onRequestRemove,
}: RoutingLegProps) {
  const { t } = useTranslation(["shipment", "common"]);
  const { AppField, Subscribe } = useFormContext();

  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (index !== 0) {
      ref.current?.scrollIntoView({ behavior: "smooth" });
    }
  }, []);

  return (
    <TimelineItem ref={ref}>
      <TimelineEvent>
        <EventHeader className="flex justify-between items-center">
          <EventTitle>{t("shipment:ROUTING_LEG_TITLE", { index: index + 1 })}</EventTitle>

          <EventAction>
            <Tooltip title={t("common:ACTION.REMOVE")}>
              <Button
                variant="destructive"
                size="icon-sm"
                disabled={!removable}
                onClick={onRequestRemove}
              >
                <Trash2 />
              </Button>
            </Tooltip>
          </EventAction>
        </EventHeader>

        <EventContent className="grid grid-cols-2 gap-4">
          <AppField
            name={`routingLegs[${index}].locationId`}
            // validators={{
            //   onChangeAsync: async (value) => {
            //     console.log("validate", value);
            //     await delay(1000);
            //     return null;
            //   },
            // }}
            children={(field) => (
              <FormField
                field={field}
                label={t("shipment:LOCATION")}
                required
                loading={field.state.meta.isValidating}
              >
                <LocationSelect
                  queryParams={{
                    modeOfTransport,
                  }}
                />
              </FormField>
            )}
          />

          <Subscribe selector={(state) => state.values.routingLegs.at(index)?.locationId}>
            {(locationId) => (
              <AppField
                name={`routingLegs[${index}].carrier`}
                children={(field) => (
                  <FormField field={field} label={t("shipment:CARRIER")} required>
                    <CarrierSelect
                      queryParams={{
                        modeOfTransport,
                        locationId,
                      }}
                    />
                  </FormField>
                )}
              />
            )}
          </Subscribe>
        </EventContent>
      </TimelineEvent>
    </TimelineItem>
  );
}
