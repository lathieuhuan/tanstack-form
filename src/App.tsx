import { Toaster } from "./components/Toaster";
import { TooltipProvider } from "./components/Tooltip";

import { Sidebar } from "./features/layout/Sidebar";
import { CreateShipment } from "./features/shipment/CreateShipment";

function App() {
  return (
    <TooltipProvider delay={0}>
      <div className="min-h-screen flex bg-gray-100">
        <Sidebar />
        <div className="grow">
          <CreateShipment />
        </div>
      </div>

      <Toaster richColors />
    </TooltipProvider>
  );
}

export default App;
