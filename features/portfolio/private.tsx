"use client";
import { useUser } from "@clerk/nextjs";
import type {PortfolioData} from "./model";
import { CardStudio } from "./card";
import { Portfolio } from "./portfolio";

export function PrivatePortfolio({owner,through,card=false,fields,editor}:{owner:string;through:string;card?:boolean; fields?:Partial<PortfolioData["profile"]>; editor?:React.ReactNode}){
  const {user}=useUser();
  if(!user || user.id!==owner) return <div role="status" className="grid gap-4 motion-safe:animate-pulse xl:grid-cols-[24%_1fr]">
    <span className="sr-only">Loading portfolio</span>
    <div className="h-80 rounded-xl bg-card"/>
    <div className="space-y-4"><div className="h-72 rounded-xl bg-card"/><div className="h-60 rounded-xl bg-card"/></div>
  </div>;
  const View=card?CardStudio:Portfolio;
  return <View editor={editor} data={{profile:{...fields,owner,id:owner,visibility:"private",name:user.fullName?.trim() || undefined,
    avatar:user.hasImage?user.imageUrl:undefined},accounts:[],through}}/>;
}
