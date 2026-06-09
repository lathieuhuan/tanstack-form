import { Select, type SelectOption, type SelectProps } from "@/components/Select";
import { EModeOfTransport } from "../constants";

type CarrierSelectProps = SelectProps<string> & {
  queryParams?: {
    modeOfTransport?: EModeOfTransport;
    locationId?: string;
  };
};

export function CarrierSelect({ queryParams, disabled, ...rest }: CarrierSelectProps) {
  const { modeOfTransport, locationId } = queryParams || {};

  return (
    <Select {...rest} disabled={disabled || !locationId || !modeOfTransport} options={OPTIONS} />
  );
}

const OPTIONS: SelectOption<string>[] = [
  { value: "fedex", label: "FedEx" },
  { value: "ups", label: "UPS Airlines" },
  { value: "delta-cargo", label: "Delta Cargo" },
  { value: "american-airlines", label: "American Airlines Cargo" },
  { value: "singapore-airlines", label: "Singapore Airlines Cargo" },
  { value: "cathay-cargo", label: "Cathay Cargo" },
  { value: "maersk", label: "Maersk Line" },
  { value: "msc", label: "MSC" },
  { value: "evergreen", label: "Evergreen Marine" },
  { value: "cosco", label: "COSCO Shipping" },
  { value: "hapag-lloyd", label: "Hapag-Lloyd" },
  { value: "cma-cgm", label: "CMA CGM" },
  { value: "jb-hunt", label: "J.B. Hunt" },
  { value: "schneider", label: "Schneider National" },
  { value: "werner", label: "Werner Enterprises" },
  { value: "swift", label: "Swift Transportation" },
  { value: "db-cargo", label: "DB Cargo" },
  { value: "sncf-fret", label: "SNCF Fret" },
  { value: "sncf-fret-par", label: "SNCF Fret" },
  { value: "cfl-cargo", label: "CFL Cargo" },
];
