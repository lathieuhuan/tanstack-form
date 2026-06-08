import { Select, type SelectOption, type SelectProps } from "@/components/Select";
import { EModeOfTransport } from "../constants";

type LocationSelectProps = SelectProps<string> & {
  queryParams?: {
    modeOfTransport?: EModeOfTransport;
  };
};

export function LocationSelect({ queryParams, disabled, ...rest }: LocationSelectProps) {
  const options = queryParams?.modeOfTransport
    ? OPTIONS.filter((option) => option.modeOfTransport === queryParams.modeOfTransport)
    : [];

  return (
    <Select
      {...rest}
      disabled={disabled || !queryParams?.modeOfTransport}
      options={options}
    />
  );
}

type LocationOption = SelectOption<string> & {
  modeOfTransport: EModeOfTransport;
};

const OPTIONS: LocationOption[] = [
  {
    value: "loc-lax",
    label: "Los Angeles International Airport (LAX)",
    modeOfTransport: EModeOfTransport.AIR,
  },
  {
    value: "loc-jfk",
    label: "John F. Kennedy International Airport (JFK)",
    modeOfTransport: EModeOfTransport.AIR,
  },
  {
    value: "loc-sin",
    label: "Singapore Changi Airport (SIN)",
    modeOfTransport: EModeOfTransport.AIR,
  },
  {
    value: "loc-sgh",
    label: "Port of Singapore",
    modeOfTransport: EModeOfTransport.SEA,
  },
  {
    value: "loc-lgb",
    label: "Port of Long Beach",
    modeOfTransport: EModeOfTransport.SEA,
  },
  {
    value: "loc-rtm",
    label: "Port of Rotterdam",
    modeOfTransport: EModeOfTransport.SEA,
  },
  {
    value: "loc-chi-dc",
    label: "Chicago Distribution Center",
    modeOfTransport: EModeOfTransport.ROAD,
  },
  {
    value: "loc-dal-wh",
    label: "Dallas Warehouse",
    modeOfTransport: EModeOfTransport.ROAD,
  },
  {
    value: "loc-ber-tml",
    label: "Berlin Rail Terminal",
    modeOfTransport: EModeOfTransport.RAIL,
  },
  {
    value: "loc-par-tml",
    label: "Paris Gare de Lyon Terminal",
    modeOfTransport: EModeOfTransport.RAIL,
  },
];
