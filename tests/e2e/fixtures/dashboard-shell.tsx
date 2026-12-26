import { createRoot } from "react-dom/client";
import { ThemeProvider } from "@/components/theme/provider";
import { Shell } from "@/features/dashboard/shell";
import { Overview } from "@/features/dashboard/overview";
import { PrivatePortfolio } from "@/features/portfolio/private";
import { CardStudio } from "@/features/portfolio/card";
import { demo } from "../../../tools/portfolio/demo";

import { ComingSoon, Entry, Picker } from "@/features/dsa/navigation";
import { collections } from "@/features/dsa/paths";
import { PracticeSheet } from "@/features/dsa/practice-sheet";
import { questionBank, topicNames, type Change, type Snapshot } from "@/features/dsa/schema";
import raw from "@/content/dsa/questions.json";

const dsa = location.hash.startsWith("#dsa");
function DsaFixture() {
  const [,path,slug] = location.hash.split("/");
  if (path!=="topic" && path!=="pattern" && path!=="company") return <Entry/>;
  if (path!=="topic") return <ComingSoon path={path}/>;
  const group = collections(initial.questions,topicNames).find(item=>item.slug===slug);
  if (!group) return <Picker topics={topicNames} bank={initial.questions} data={initial}/>;
  return <PracticeSheet title={group.name} questions={group.questions} initial={initial} save={save}/>;
}
const initial:Snapshot = {topics:[...topicNames], questions:questionBank.parse(raw), entries:[], activity:{}, today:"2026-06-30", zone:"UTC"};
const save = async ({reviewed,...input}:Change) => ({
  status:"ok" as const,
  data:{...initial,activity:input.completed?{"2026-06-30":1}:initial.activity,
    entries:[{...input, revision:input.revision+1, revisit:input.revisit && !reviewed,
      lastReview:reviewed?initial.today:null,reviews:reviewed?1:0}]},
});
const portfolio=location.hash.startsWith("#portfolio");
const sample={...demo,profile:{...demo.profile,skills:["Java","SQL","Python"],companies:["TCS","Infosys"],completedTopics:32,studyStreak:11}};
createRoot(document.getElementById("fixture")!).render(
  <ThemeProvider>
    <Shell active={dsa?"DSA Sheet":portfolio?"Portfolio":"Dashboard"} owner="test" compact={false}>
      {dsa ? <DsaFixture/> :
        location.hash==="#sample" ? <CardStudio data={sample}/> :
        portfolio ? <PrivatePortfolio owner="test" through="2026-06-30" card={location.hash.includes("card")}/> :
        <Overview owner="test" name="Student" />}
    </Shell>
  </ThemeProvider>
);
