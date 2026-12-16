type VerifiedLink = {
  platform: "LinkedIn" | "GitHub" | "Website";
  url: `https://${string}`;
  verified: true;
};

export type Contributor = {
  name: string;
  photo: `/${string}.png`;
  shape: "butterfly" | "arch" | "capsule" | "stack";
  role: string;
  description: string;
  achievement?: string;
  links?: VerifiedLink[];
};

// Owner-supplied review copy. Obtain each contributor's approval before release.
export const contributors: Contributor[] = [
  {
    name: "Kaish", photo: "/kaish.png", shape: "butterfly",
    achievement: "GATE 2026 (1000 RANK)",
    role: "Core CS Content Contributor",
    description: "Helps create comprehensive study materials for core computer science subjects.",
  },
  {
    name: "Ravi Kishan", photo: "/ravi.png", shape: "arch",
    role: "DSA Content Contributor",
    description: "Helps curate DSA practice questions and placement-focused coding resources.",
    achievement: "TCS NQT Prime Selected",
  },
  {
    name: "Vishnukant", photo: "/vishnu.png", shape: "capsule",
    achievement: "Placed in inTimeTec",
    role: "Aptitude, Reasoning & Verbal Contributor",
    description: "Helps create preparation resources for quantitative aptitude, logical reasoning and verbal ability.",
  },
  {
    name: "Sonu", photo: "/sonu.png", shape: "stack",
    achievement: "Startup Founder",
    role: "SQL & Mock Test Contributor",
    description: "Helps create SQL practice resources and mock assessments.",
  },
];
