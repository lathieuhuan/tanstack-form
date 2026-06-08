import { Select, type SelectOption, type SelectProps } from "@/components/Select";
import { EModeOfTransport } from "../constants";

type CarrierSelectProps = SelectProps<string> & {
  queryParams?: {
    modeOfTransport?: EModeOfTransport;
    locationId?: string;
  };
};

export function CarrierSelect({ queryParams, disabled, ...rest }: CarrierSelectProps) {
  const options =
    queryParams?.modeOfTransport && queryParams?.locationId
      ? OPTIONS.filter(
          (option) =>
            option.modeOfTransport === queryParams.modeOfTransport &&
            option.locationId === queryParams.locationId,
        )
      : [];

  return (
    <Select
      {...rest}
      disabled={disabled || !queryParams?.locationId || !queryParams?.modeOfTransport}
      options={options}
    />
  );
}

type CarrierOption = SelectOption<string> & {
  modeOfTransport: EModeOfTransport;
  locationId: string;
};

const OPTIONS: CarrierOption[] = [
  { value: "fedex", label: "FedEx", modeOfTransport: EModeOfTransport.AIR, locationId: "loc-lax" },
  { value: "ups", label: "UPS Airlines", modeOfTransport: EModeOfTransport.AIR, locationId: "loc-lax" },
  {
    value: "delta-cargo",
    label: "Delta Cargo",
    modeOfTransport: EModeOfTransport.AIR,
    locationId: "loc-jfk",
  },
  {
    value: "american-airlines",
    label: "American Airlines Cargo",
    modeOfTransport: EModeOfTransport.AIR,
    locationId: "loc-jfk",
  },
  {
    value: "singapore-airlines",
    label: "Singapore Airlines Cargo",
    modeOfTransport: EModeOfTransport.AIR,
    locationId: "loc-sin",
  },
  {
    value: "cathay-cargo",
    label: "Cathay Cargo",
    modeOfTransport: EModeOfTransport.AIR,
    locationId: "loc-sin",
  },
  {
    value: "maersk",
    label: "Maersk Line",
    modeOfTransport: EModeOfTransport.SEA,
    locationId: "loc-sgh",
  },
  {
    value: "msc",
    label: "MSC",
    modeOfTransport: EModeOfTransport.SEA,
    locationId: "loc-sgh",
  },
  {
    value: "evergreen",
    label: "Evergreen Marine",
    modeOfTransport: EModeOfTransport.SEA,
    locationId: "loc-lgb",
  },
  {
    value: "cosco",
    label: "COSCO Shipping",
    modeOfTransport: EModeOfTransport.SEA,
    locationId: "loc-lgb",
  },
  {
    value: "hapag-lloyd",
    label: "Hapag-Lloyd",
    modeOfTransport: EModeOfTransport.SEA,
    locationId: "loc-rtm",
  },
  {
    value: "cma-cgm",
    label: "CMA CGM",
    modeOfTransport: EModeOfTransport.SEA,
    locationId: "loc-rtm",
  },
  {
    value: "jb-hunt",
    label: "J.B. Hunt",
    modeOfTransport: EModeOfTransport.ROAD,
    locationId: "loc-chi-dc",
  },
  {
    value: "schneider",
    label: "Schneider National",
    modeOfTransport: EModeOfTransport.ROAD,
    locationId: "loc-chi-dc",
  },
  {
    value: "werner",
    label: "Werner Enterprises",
    modeOfTransport: EModeOfTransport.ROAD,
    locationId: "loc-dal-wh",
  },
  {
    value: "swift",
    label: "Swift Transportation",
    modeOfTransport: EModeOfTransport.ROAD,
    locationId: "loc-dal-wh",
  },
  {
    value: "db-cargo",
    label: "DB Cargo",
    modeOfTransport: EModeOfTransport.RAIL,
    locationId: "loc-ber-tml",
  },
  {
    value: "sncf-fret",
    label: "SNCF Fret",
    modeOfTransport: EModeOfTransport.RAIL,
    locationId: "loc-ber-tml",
  },
  {
    value: "sncf-fret-par",
    label: "SNCF Fret",
    modeOfTransport: EModeOfTransport.RAIL,
    locationId: "loc-par-tml",
  },
  {
    value: "cfl-cargo",
    label: "CFL Cargo",
    modeOfTransport: EModeOfTransport.RAIL,
    locationId: "loc-par-tml",
  },
];
