import { CreateShipment } from "./features/shipment/CreateShipment";
import { Sidebar } from "./features/layout/Sidebar";
import { TooltipProvider } from "./components/Tooltip";

function App() {
  return (
    <TooltipProvider delay={0}>
      <div className="min-h-screen flex bg-gray-100">
        <Sidebar />
        <div className="grow">
          <CreateShipment />
        </div>
      </div>
    </TooltipProvider>
  );
}

export default App;
