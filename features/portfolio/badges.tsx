// Hand-drawn medal faces, all centered on (36, 35) in the same die.
export const badges = {
  "First Launch":["#2dd4bf","M24 37L30 31Q40 18 51 20Q52 31 39 41L33 47L34 40L30 36ZM28 42L23 48M41 29h1"],
  "Code Warrior":["#60a5fa","M28 27L19 35L28 43M44 27L53 35L44 43M39 23L33 47"],
  "Binary Search Master":["#c084fc","M39 40a10 10 0 1 1 1-1L49 49M32 26V36M28 31H36"],
  "Consistent Learner":["#fb923c","M19 27Q29 24 36 30Q43 24 53 27V44Q43 41 36 47Q29 41 19 44ZM36 30V47"],
  "7-Day Streak":["#fbbf24","M29 25H44L33 46M32 36H41"],
  "30-Day Streak":["#fb923c","M22 26H32L25 34Q39 34 30 44Q26 47 22 43M39 31a5 5 0 0 1 10 0v9a5 5 0 0 1-10 0Z"],
  "100-Day Streak":["#f87171","M18 30L22 26V44M29 30a4 4 0 0 1 8 0v10a4 4 0 0 1-8 0ZM44 30a4 4 0 0 1 8 0v10a4 4 0 0 1-8 0Z"],
  "Aptitude Ace":["#38bdf8","M24 46L36 23L48 46M29 38H43"],
  "Reasoning Master":["#a78bfa","M36 21L51 29V42L36 50L21 42V29ZM21 29L36 37L51 29M36 37V50"],
  "Core CS Master":["#2dd4bf","M25 25H47V45H25ZM32 32H40V38H32ZM31 20V25M41 20V25M31 45V50M41 45V50"],
  "SQL Expert":["#818cf8","M23 27a13 5 0 1 0 26 0a13 5 0 1 0-26 0V44a13 5 0 0 0 26 0V27M23 36Q36 45 49 36"],
  "Mock Test Champion":["#facc15","M27 24H45Q45 41 36 41Q27 41 27 24ZM27 27H20Q20 35 29 36M45 27H52Q52 35 43 36M36 41V48M29 48H43"],
  "Goal Crusher":["#f472b6","M37 22a13 13 0 1 0 12 12M36 35L50 21M43 21V28H50"],
  "Placement Preparation Milestone":["#34d399","M21 29H51V46H21ZM30 29V23H42V29M21 34Q36 41 51 34M36 36V40"],
} as const;
export type BadgeName=keyof typeof badges;
export const designs=Object.keys(badges) as BadgeName[];
const dies=["M36 3L64 18V50L36 68L8 50V18Z","M36 3L50 12L65 15L62 43L51 58L36 68L21 58L10 43L7 15L22 12Z","M36 2L46 11L60 10L62 24L70 35L62 46L60 60L46 59L36 69L26 59L12 60L10 46L2 35L10 24L12 10L26 11Z"];

export function Medal({name,earned}:{name:BadgeName; earned:boolean}){
  const [color,glyph]=badges[name];
  return <svg aria-hidden viewBox="0 0 72 72" className={`mx-auto size-full max-w-20 ${earned?"":"opacity-75 saturate-50"}`}>
    <path d={dies[designs.indexOf(name)%3]} fill={color} stroke="#191a25" strokeWidth="2"/>
    <path d="M36 5L57 17L36 33L15 17Z" fill="white" opacity=".4"/>
    <path d="M14 47L36 35L58 47L36 63Z" opacity=".32"/>
    <circle cx="36" cy="35" r="23" fill="#141624" stroke="white" strokeOpacity=".7"/>
    <path d={glyph} stroke={color} strokeWidth="3.4" fill="none" strokeLinecap="round" strokeLinejoin="round"/>
    <path d="M25 55L36 59L47 55L36 63Z" fill="white"/>
  </svg>;
}
