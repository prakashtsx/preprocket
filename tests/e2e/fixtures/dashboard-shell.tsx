import { createRoot } from "react-dom/client";
import { ThemeProvider } from "@/components/theme/provider";
import { Shell } from "@/features/dashboard/shell";
import { Overview } from "@/features/dashboard/overview";
import { PrivatePortfolio } from "@/features/portfolio/private";
import { CardStudio } from "@/features/portfolio/card";
import { demo } from "../../../tools/portfolio/demo";

const portfolio=location.hash.startsWith("#portfolio");
const sample={...demo,profile:{...demo.profile,skills:["Java","SQL","Python"],companies:["TCS","Infosys"],completedTopics:32,studyStreak:11}};
createRoot(document.getElementById("fixture")!).render(
  <ThemeProvider>
    <Shell active={portfolio?"Portfolio":"Dashboard"} owner="test" compact={false}>
      {location.hash==="#sample" ? <CardStudio data={sample}/> :
        portfolio ? <PrivatePortfolio owner="test" through="2026-06-30" card={location.hash.includes("card")}/> :
        <Overview owner="test" name="Student" />}
    </Shell>
  </ThemeProvider>
);
