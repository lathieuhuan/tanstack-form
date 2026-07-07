import { createRoot } from "react-dom/client";
import App from "./App.tsx";

import "./index.css";
import "./lib/i18n.ts";
import "./lib/zod.ts";

createRoot(document.getElementById("root")!).render(<App />);
