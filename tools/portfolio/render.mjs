// Run after a production build. Only local files are available to the browser.
import { build } from "vite";
import { chromium } from "@playwright/test";
import { readFileSync,readdirSync } from "node:fs";
import { execFileSync } from "node:child_process";
import { resolve } from "node:path";
const root=process.argv[2]??".";
const assets=root+"/.next/static";
const compiledCss=process.argv[3];
const output=await build({logLevel:"error",configFile:false,resolve:{alias:{"@":process.cwd(),"next/link":"virtual-link"}},
  plugins:[{name:"offline",resolveId:id=>id==="virtual-link"?id:null,load:id=>id==="virtual-link"?'export default "a"':null}],
  define:{"process.env.NODE_ENV":'"production"'},
  build:{write:false,lib:{entry:resolve("tools/portfolio/fixture.tsx"),name:"Demo",formats:["iife"]}}});
const browser=await chromium.launch();
try {
  const page=await browser.newPage({viewport:{width:1632,height:952},deviceScaleFactor:2,reducedMotion:"reduce"});
  page.on("pageerror",error=>console.error(error));
  await page.route("**/*",r=>{
    const {pathname}=new URL(r.request().url());
    if(pathname==="/portrait.svg") return r.fulfill({path:"tools/portfolio/portrait.svg"});
    if(/^\/platforms\/[a-z]+.svg$/.test(pathname))return r.fulfill({path:"public"+pathname});
    if(pathname==="/")return r.fulfill({contentType:"text/html",body:'<html class="dark"><body><div id="fixture"></div></body></html>'});
    return r.abort();
  });
  await page.goto("https://offline.invalid/");
  for(const file of readdirSync(assets,{recursive:true}).filter(f=>f.endsWith(".css")))await page.addStyleTag({path:assets+"/"+file});
  for(const file of readdirSync(assets+"/media").filter(f=>f.endsWith(".p.woff2"))){
    const path=assets+"/media/"+file;
    const family=execFileSync("fc-scan",["--format","%{family}\n",path],{encoding:"utf8"}).split("\n")[0];
    await page.addStyleTag({content:`@font-face{font-family:"${family}";font-weight:100 900;src:url(data:font/woff2;base64,${readFileSync(path).toString("base64")})}`});
  }
  await page.addStyleTag({content:`#fixture{padding:24px 32px;background:#09090b;--card:#111113;--border:#27272a;--font-geist-sans:Geist;--font-geist-mono:"Geist Mono";font-family:Geist} h1,h2{font-family:"Plus Jakarta Sans",sans-serif} #profile h2:after{content:"DEMO DATA";display:block;margin-top:6px;color:#5eead4;font:12px "Geist Mono";letter-spacing:1px}`});
  if(compiledCss) await page.addStyleTag({path:compiledCss});
  await page.addScriptTag({content:output[0].output[0].code});
  await page.locator("img").waitFor();
  await page.evaluate(()=>document.fonts.ready);
  execFileSync("magick",["png:-","-quality","92","public/portfolio-preview.webp"],{input:await page.screenshot()});
} finally {await browser.close()}
