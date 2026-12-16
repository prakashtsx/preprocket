type Company = { name: string; order: number; logo: string; width: number };
type FAQ = { key: string; question: string; answer: string; order: number };
export type Capability = {
  key: "dsa" | "cs" | "progress" | "notes" | "revision";
  label: string;
  description: string;
  status: "Upcoming" | "Preview only" | "Available";
  destination?: string;
  previewArea?: "DSA" | "core CS";
};

export const companies: Company[] = [
  { name: "TCS", order: 1, logo: "/companies/tcs.svg", width: 118 },
  { name: "Infosys", order: 2, logo: "/companies/infosys.svg", width: 104 },
  { name: "Wipro", order: 3, logo: "/companies/wipro.svg", width: 104 },
  { name: "Accenture", order: 4, logo: "/companies/accenture.svg", width: 138 },
  { name: "Cognizant", order: 5, logo: "/companies/cognizant.svg", width: 158 },
  { name: "Capgemini", order: 6, logo: "/companies/capgemini.svg", width: 149 },
  { name: "HCLTech", order: 7, logo: "/companies/hcltech.svg", width: 132 },
  { name: "Tech Mahindra", order: 8, logo: "/companies/tech-mahindra.svg", width: 144 },
  { name: "IBM", order: 9, logo: "/companies/ibm.svg", width: 89 },
];

export const capabilities: Capability[] = [
  { key: "dsa", label: "Topic-wise DSA", status: "Upcoming",
    description: "Practice data structures and algorithms one topic at a time, from arrays to trees." },
  { key: "cs", label: "Core computer science", status: "Upcoming",
    description: "Connect the concepts behind databases, operating systems and computer networks." },
  { key: "progress", label: "Preparation progress", status: "Upcoming",
    description: "See which topics you’ve covered and where to focus next." },
  { key: "notes", label: "Notes and bookmarks", status: "Upcoming",
    description: "Keep your explanations alongside the problems you want to revisit." },
  { key: "revision", label: "Organized revision", status: "Upcoming",
    description: "Group topics into review sessions before your next interview." },
];

export const faqs: FAQ[] = [
  { key: "purpose", order: 1, question: "What is PrepRocket?",
    answer: "PrepRocket helps students and recent graduates prepare for software placements. Try the interactive previews on this page to see how practice, revision and progress tracking could work." },
  { key: "pricing", order: 2, question: "Is PrepRocket free to use?",
    answer: "Yes. PrepRocket is initially free to use. You can try the public previews without paying or signing up." },
  { key: "companies", order: 3, question: "Which companies can I prepare for?",
    answer: "Examples include TCS, Infosys, Wipro, Accenture, Cognizant, Capgemini, HCLTech, Tech Mahindra and IBM. These are preparation targets. Hiring processes vary by employer." },
  { key: "beginners", order: 4, question: "Is PrepRocket suitable for beginners?",
    answer: "Yes. Try the step-by-step Binary Search example in DSA Practice or explore the short explanations in Core CS. Full learning modules are planned." },
  { key: "areas", order: 5, question: "Does PrepRocket cover aptitude, reasoning and verbal ability?",
    answer: "You can try a sample question in each area and get instant feedback. Full practice sets are planned." },
  { key: "progress", order: 6, question: "Can I track my preparation progress?",
    answer: "Personal progress tracking is planned and will require an account. The analytics preview uses sample data and does not save your activity." },
  { key: "assessments", order: 7, question: "Will PrepRocket provide mock tests and interview preparation?",
    answer: "Both are planned. For now, try the short sample assessment and read the scripted technical and HR interview examples." },
  { key: "previews", order: 8, question: "Can I explore resources without creating an account?",
    answer: "Yes. The previews on this page are open to everyone. Public resources in Explore will also be accessible without an account once published." },
];
