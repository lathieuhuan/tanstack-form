import { CreateShipment } from "./features/shipment/CreateShipment";
import { Sidebar } from "./features/layout/Sidebar";

function App() {
  return (
    <div className="min-h-screen flex bg-gray-100">
      <Sidebar />
      <div className="grow">
        <CreateShipment />
      </div>
    </div>
  );
}

export default App;
