import { ShipmentForm } from "./components/ShipmentForm";
import { ModuleSettingsProvider } from "@/lib/module-settings";

export function CreateShipment() {
  return (
    <ModuleSettingsProvider localeNs={["shipment"]}>
      <div className="space-y-4 py-4">
        {/* <div className="px-4 flex justify-between">
          <h1 className="text-2xl font-bold">Create Shipment</h1>
        </div> */}

        <div className="px-4">
          <ShipmentForm />
        </div>
      </div>
    </ModuleSettingsProvider>
  );
}
