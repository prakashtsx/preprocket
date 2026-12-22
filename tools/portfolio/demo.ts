import { sources,type PortfolioData } from "@/features/portfolio/model";
import { designs } from "@/features/portfolio/badges";

const through="2026-06-30";
const owner="fictional-demo";
const activity:Record<string,number>={};
let current=0,longest=0;
for(let i=364;i>=0;i--){
  const date=new Date(Date.parse(through)-i*86400000).toISOString().slice(0,10);
  const n=i===12 || (i>12 && Math.sin(i*983.13)<-.55)?0:1+Math.floor(Math.abs(Math.sin(i*7.24)**3)*12);
  activity[date]=n;
  current=n?current+1:0;
  longest=Math.max(longest,current);
}
export const demo:PortfolioData={
  profile:{owner,id:owner,visibility:"private",name:"Mira Rao",username:"mira_codes",
    avatar:"/portrait.svg",
    bio:"Computer science student exploring algorithms and distributed systems.",
    location:"Pune, India",college:"Meridian Institute",education:"B.Tech",goal:"Software engineer"},
  through,
  accounts:sources.map((platform,i)=>({owner,id:platform,platform,username:"mira_codes",connection:"connected",sync:"current",
    snapshot:{owner,id:platform,profileId:platform,observedAt:through,solved:[356,172,84][i]}})),
  stats:{solved:612,activeDays:Object.values(activity).filter(Boolean).length,current,longest,activity,
    submissions:Object.values(activity).reduce((a,b)=>a+b),difficulty:{Easy:214,Medium:312,Hard:86},
    topics:{Arrays:128,Strings:102,Hashing:88,"Binary Search":74,Trees:59,Graphs:46}},
  milestones:designs.slice(0,4).map(name=>({owner,id:name,name,type:"badge",criterion:"Illustrative milestone",evidence:["demo"],awardedAt:through})),
};
