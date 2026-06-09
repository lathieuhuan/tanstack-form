import { Select, type SelectOption, type SelectProps } from "@/components/Select";
import { EModeOfTransport } from "../constants";

type LocationSelectProps = SelectProps<string> & {
  queryParams?: {
    modeOfTransport?: EModeOfTransport;
  };
};

export function LocationSelect({ queryParams, disabled, ...rest }: LocationSelectProps) {
  const { modeOfTransport } = queryParams || {};

  return <Select {...rest} disabled={disabled || !modeOfTransport} options={OPTIONS} />;
}

const OPTIONS: SelectOption<string>[] = [
  { value: "loc-lax", label: "Los Angeles International Airport (LAX)" },
  { value: "loc-jfk", label: "John F. Kennedy International Airport (JFK)" },
  { value: "loc-sin", label: "Singapore Changi Airport (SIN)" },
  { value: "loc-sgh", label: "Port of Singapore" },
  { value: "loc-lgb", label: "Port of Long Beach" },
  { value: "loc-rtm", label: "Port of Rotterdam" },
  { value: "loc-chi-dc", label: "Chicago Distribution Center" },
  { value: "loc-dal-wh", label: "Dallas Warehouse" },
  { value: "loc-ber-tml", label: "Berlin Rail Terminal" },
  { value: "loc-par-tml", label: "Paris Gare de Lyon Terminal" },
];
