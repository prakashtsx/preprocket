import { createRoot } from "react-dom/client";
import { Portfolio } from "@/features/portfolio/portfolio";
import { demo } from "./demo";

createRoot(document.getElementById("fixture")!).render(<Portfolio data={demo}/>);
