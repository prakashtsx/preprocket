import {connections, type PortfolioData} from "./model";

export function cardContent(data:PortfolioData, placement:boolean){
  const p=data.profile;
  const platforms=connections(data).filter(l=>l.account?.connection==="connected").map(l=>l.platform);
  const awards=data.milestones?.filter(m=>m.owner===p.owner && m.type==="badge" && m.evidence.length && m.awardedAt);
  const labels=placement?["Completed topics","Study streak"]:["Questions solved","Active days"];
  const values=placement?[p.completedTopics,p.studyStreak]:[data.stats?.solved,data.stats?.activeDays];
  return {
    title:placement?"Placement Preparation":"Problem Solving",
    name:p.name||"Student",username:p.username?"@"+p.username:"",
    avatar:p.avatar,
    platforms:placement?[]:platforms,
    metrics:labels.map((label,i)=>({label,value:p.card?.showStats===false || values[i]==null?"—":values[i].toLocaleString("en")})),
    details:placement?[awards?.length?awards.length+" preparation awards":"",p.companies?.join(" · ")].filter(Boolean).join("  /  "):"",
    skills:p.skills?.slice(0,4)??[],
  };
}
export type Content=ReturnType<typeof cardContent>;

async function picture(url:string){
  const image=new Image();
  image.crossOrigin="anonymous";
  image.referrerPolicy="no-referrer";
  image.src=url;
  await image.decode();
  return image;
}

// Preview and download share pixels. Never read back a non-CORS image.
export async function drawCard(canvas:HTMLCanvasElement,logo:SVGSVGElement,card:Content){
  const ctx=canvas.getContext("2d");
  if(!ctx) throw new Error("Canvas unavailable");
  const style=getComputedStyle(canvas);
  const body=style.fontFamily.split(",")[0];
  const heading=style.getPropertyValue("--workspace-heading").split(",")[0].trim()||body;
  const mono=style.getPropertyValue("--font-geist-mono").split(",")[0].trim()||"monospace";
  const [avatar,logos]=await Promise.all([
    card.avatar?picture(card.avatar).catch(()=>null):undefined,
    Promise.all(card.platforms.map(p=>picture("/platforms/"+p.toLowerCase()+".svg"))),
    document.fonts.load("700 32px "+heading,card.name),
    document.fonts.load("700 32px "+body),
    document.fonts.load("500 16px "+body),
    card.username ? document.fonts.load("500 16px "+mono,card.username) : undefined,
  ]);
  const accent=card.title==="Problem Solving"?"#64f0d2":"#c2acff";
  ctx.setTransform(3,0,0,3,0,0);
  ctx.fillStyle="#0d141e";
  ctx.fillRect(0,0,420,600);
  function box(x:number,y:number,w:number,h:number,r:number,color:string){
    ctx!.fillStyle=color;
    ctx!.beginPath();ctx!.roundRect(x,y,w,h,r);ctx!.fill();
  }
  function text(label:string,y:number,size:number,weight=500,color="#f6f8fa",family=body,x=210,width=360){
    ctx!.fillStyle=color;
    ctx!.font=weight+" "+size+"px "+family;
    ctx!.textAlign="center";
    ctx!.fillText(label,x,y,width);
  }
  const spare=!card.details && !card.skills.length && !logos.length;
  ctx.save();
  if(spare)ctx.translate(0,24);
  ctx.strokeStyle=accent+"38";
  ctx.lineWidth=1;
  for(const radius of [132,178,248]){
    ctx.beginPath();
    ctx.ellipse(210,168,radius,radius*.39,-.34,0,2*Math.PI);
    ctx.stroke();
  }
  for(const [x,y] of [[44,161],[349,95],[64,242],[308,186],[100,128],[392,216]]){
    box(x,y,4,4,2,accent);
  }
  ctx.save();
  ctx.translate(23,22);ctx.scale(.68,.68);ctx.fillStyle=accent;
  for(const path of logo.querySelectorAll("path"))ctx.fill(new Path2D(path.getAttribute("d")!),"evenodd");
  ctx.restore();
  text("PrepRocket",42,17,700,"white",heading,103,108);
  text(card.title,41,12,500,accent,body,316,158);
  box(134,92,152,152,76,accent);
  box(136,94,148,148,74,"#0d141e");
  box(141,99,138,138,69,"#213344");
  if(avatar){
    ctx.save();
    ctx.beginPath();ctx.arc(210,168,69,0,2*Math.PI);ctx.clip();
    const scale=138/Math.min(avatar.naturalWidth,avatar.naturalHeight);
    const w=avatar.naturalWidth*scale,h=avatar.naturalHeight*scale;
    ctx.drawImage(avatar,210-w/2,168-h/2,w,h);
    ctx.restore();
  } else {
    const initials=card.name.split(/\s+/).slice(0,2).map(w=>Array.from(w)[0]).join("").toUpperCase();
    text(initials,186,52,700,accent,heading,210,110);
  }
  text(card.name,295,31,700,"#ffffff",heading);
  if(card.username)text(card.username,321,15,500,"#a4b5ca",mono);
  ctx.restore();
  ctx.save();
  if(spare)ctx.translate(0,34);
  card.metrics.forEach(({label,value},i)=>{
    const x=26+i*188;
    box(x,348,180,100,12,"#192431");
    text(value,400,39,700,accent,body,x+90,156);
    text(label,425,14,500,"#d4dce5",body,x+90,164);
  });
  ctx.restore();
  logos.forEach((image,i)=>{
    const x=210+(i-(logos.length-1)/2)*48;
    box(x-17,467,34,34,17,"#f2f6fa");
    ctx.drawImage(image,x-11,473,22,22);
  });
  text(card.details,489,14);
  const space=360/card.skills.length;
  card.skills.forEach((skill,i)=>{
    const x=30+space*i;
    box(x+3,514,space-6,26,8,"#1d2b3d");
    text(skill,532,13,500,"#d4dce5",body,x+space/2,space-14);
  });
  ctx.strokeStyle="#344357";
  ctx.beginPath();ctx.roundRect(1,1,418,598,14);ctx.stroke();
  box(26,553,368,1,0,"#344357");
  text("preprocket.app",581,14,500,accent,mono);
  return avatar!==null;
}
