import { expect, test, type Page } from "@playwright/test";
import { resolve } from "node:path";

// Exercise the real shell with the site's compiled CSS, without a test route,
// authentication bypass or saved credentials in the application.
let bundle: string;
let fixtureStyles: string;
test.beforeAll(async () => {
  const { build } = await import("vite");
  const output = await build({
    configFile: false,
    logLevel: "error",
    resolve: { alias: { "@": process.cwd() } },
    define: { "process.env.NODE_ENV": '"production"' },
    plugins: [{
      name: "isolated-dashboard",
      enforce: "pre",
      resolveId(id) {
        if (id === "@clerk/nextjs" || id === "next/link" || id === "next/image") return "virtual:" + id;
      },
      load(id) {
        if (id === "virtual:next/image") return 'export default "img"';
        if (id === "virtual:next/link") return 'export default "a"';
        if (id === "virtual:@clerk/nextjs") return `
          export const useUser = () => ({user:{id:"test",fullName:"Test Student",hasImage:location.hash.includes("avatar"),imageUrl:"https://images.invalid/avatar.svg"}});
          export const useClerk = () => ({openUserProfile(){document.title="Manage Account"}});
        `;
      },
    }],
    build: {
      write: false,
      lib: { entry: resolve("tests/e2e/fixtures/dashboard-shell.tsx"), name: "DashboardFixture", formats: ["iife"] },
    },
  });
  if (!Array.isArray(output)) throw new Error("Expected a browser bundle");
  bundle = output[0].output[0].code;
  fixtureStyles = output[0].output.flatMap(file=>
    file.type==="asset" && file.fileName.endsWith(".css") ? [String(file.source)] : []
  ).join("\n");
});

async function mount(page: Page, width: number, height: number, theme: string, hash="") {
  await page.setViewportSize({width, height});
  await page.route("**/*", route => route.request().resourceType() === "script" ? route.abort() : route.fallback());
  await page.goto("/"+hash);
  await page.evaluate(theme => {
    localStorage.setItem("preprocket-theme", theme);
    const root = document.createElement("div");
    root.id = "fixture";
    document.body.replaceChildren(root);
  }, theme);
  // The isolated Home fixture never requests the protected page's heading font.
  if(process.env.REVIEW_FONT) {
    const {readFile}=await import("node:fs/promises");
    const font=(await readFile(process.env.REVIEW_FONT)).toString("base64");
    await page.addStyleTag({content:`@font-face{font-family:Jakarta;font-weight:200 800;src:url(data:font/woff2;base64,${font})}#fixture{--workspace-heading:Jakarta}`});
  }
  if (fixtureStyles) await page.addStyleTag({content:fixtureStyles});
  await page.addScriptTag({content: bundle});
  await page.locator("#workspace").waitFor();
  await page.evaluate(() => document.fonts.ready);
  await expect(page.locator("html")).toHaveClass(new RegExp(theme));
}

async function geometry(page: Page) {
  return page.evaluate(() => {
    const main = document.querySelector("main")!;
    const header = document.querySelector("header")!.getBoundingClientRect();
    const side = document.querySelector("aside")!;
    const logo = document.querySelector("header a svg")!.getBoundingClientRect();
    return {
      height: document.documentElement.scrollHeight, y: window.scrollY, top: header.top,
      headerBottom: header.bottom, sideHeight: side.clientHeight, mainHeight: main.clientHeight,
      width: main.clientWidth, offset: main.scrollTop, max: main.scrollHeight - main.clientHeight,
      overflow: [document.documentElement, side, main].some(el => el.scrollWidth > el.clientWidth),
      logo: [logo.left, logo.top, logo.width, logo.height],
    };
  });
}

for (const theme of ["dark","light"]) {
  for (const [width,height] of [[1024,540],[1280,844],[1440,900]]) {
    test(`desktop shell ${width} ${theme} owns both scroll regions`, async ({page}) => {
      await page.emulateMedia({reducedMotion: theme === "dark" ? "reduce" : "no-preference"});
      await mount(page,width,height,theme);
      const main = page.locator("#workspace");
      const before = await geometry(page);
      const brand = page.locator("header a");
      await expect(page.getByRole("link",{name:"Portfolio",exact:true})).toHaveAttribute("href","/dashboard/portfolio");
      const wordmark = brand.getByText("PrepRocket", {exact:true});
      expect(before.max).toBeGreaterThan(0);
      for (const position of [0,0.5,1,"short"] as const) {
        if (position === "short") await main.evaluate(el => el.replaceChildren("Short content"));
        else await main.evaluate((el,fraction) => {el.scrollTop = fraction*(el.scrollHeight-el.clientHeight);},position);
        for (const compact of [true,false]) {
          const start = await geometry(page);
          await page.getByRole("button",{name:compact ? "Collapse sidebar":"Expand sidebar"}).click();
          const during = await page.evaluate(async () => {
            const rail = document.querySelector("aside nav")!;
            const sidebar = document.querySelector("aside")!;
            let overflow = 0;
            do {
              overflow = Math.max(overflow, rail.scrollWidth - rail.clientWidth);
              await new Promise(requestAnimationFrame);
            } while (sidebar.getAnimations().some(animation => animation.playState === "running"));
            window.scrollTo(0,document.documentElement.scrollHeight);
            return overflow;
          });
          expect(during).toBe(0);
          const now = await geometry(page);
          expect(now).toMatchObject({height, y:0, top:0, headerBottom:before.headerBottom,
            mainHeight:height-before.headerBottom,sideHeight:height-before.headerBottom,logo:before.logo,overflow:false});
          expect(now.width > before.width).toBe(compact);
          expect(Math.abs(now.offset - Math.min(start.offset,now.max))).toBeLessThanOrEqual(1);
          if (position === "short") expect(now.max).toBe(0);
          await expect(brand).toHaveAccessibleName(/PrepRocket/);
          await expect(wordmark).toBeVisible({visible:!compact});
          const nav = page.locator("aside nav");
          expect(await nav.evaluate(el => el.scrollHeight - el.clientHeight)).toBe(0);
          await expect(nav.getByRole("button",{name:"Sign Out"})).toBeInViewport({ratio:1});
          if (!compact) {
            await expect(page.locator("aside").getByText("Company Preparation")).toBeVisible();
          }
          if (compact) {
            await expect(page.locator("header a")).toHaveCSS("width", "32px");
            const icons = page.locator("aside nav svg");
            await expect(icons).toHaveCount(17);
            const centers = await icons.evaluateAll(nodes => nodes.map(node => {
              // All icons must already be visible, including Sign Out.
              const rect = node.getBoundingClientRect();
              const rail = node.closest("aside")!.getBoundingClientRect();
              if (rect.top < rail.top || rect.bottom > rail.bottom || rect.left < rail.left || rect.right > rail.right) return -1;
              return rect.x + rect.width/2;
            }));
            expect(Math.min(...centers)).toBeGreaterThan(0);
            expect(Math.max(...centers)-Math.min(...centers)).toBeLessThan(1);
            // Tab back from the last action to check the keyboard tooltip.
            await page.locator("aside").getByRole("button", {name:"Sign Out"}).focus();
            await page.evaluate(() => new Promise(requestAnimationFrame));
            await page.keyboard.press("Shift+Tab");
            await expect(page.locator("aside").getByRole("button", {name:"Settings"})).toBeFocused();
            await expect(page.getByRole("tooltip")).toHaveText("Settings");
            await page.keyboard.press("Escape");
            expect((await geometry(page)).offset).toBe(now.offset);
          }
        }
      }
    });
  }

  for (const width of [320,390,768]) {
    test(`drawer ${width} ${theme} preserves content scroll`,async ({page}) => {
      await page.emulateMedia({reducedMotion:"reduce"});
      await mount(page,width,600,theme);
      const main = page.locator("#workspace");
      const opener = page.getByRole("button",{name:"Open navigation"});
      for (const fraction of [0,0.5,1,"short"] as const) {
        if (fraction === "short") await main.evaluate(el => el.replaceChildren("Short content"));
        else await main.evaluate((el,f) => {el.scrollTop = f*(el.scrollHeight-el.clientHeight);},fraction);
        const start = await geometry(page);
        expect(start).toMatchObject({height:600,top:0,overflow:false});
        await opener.click();
        const drawer = page.getByRole("dialog");
        await expect(drawer.getByText("Sign Out")).toBeInViewport({ratio:1});
        expect(await drawer.locator("nav").evaluate(el => el.scrollHeight - el.clientHeight)).toBe(0);
        await expect(drawer.getByText("Settings")).toBeInViewport();
        await page.mouse.move(width-2,300);
        await page.mouse.wheel(0,400);
        if (fraction === "short") await page.mouse.click(width-2,300);
        else await page.keyboard.press("Escape");
        await expect(opener).toBeFocused();
        expect(await geometry(page)).toEqual(start);
      }
      await page.getByRole("button",{name:"Dark mode"}).click();
      await expect(page.locator("html")).toHaveClass(new RegExp(theme==="dark"?"light":"dark"));
      await page.getByRole("button",{name:"Profile menu"}).click();
      await page.getByRole("menuitem",{name:"Manage Account"}).click();
      await expect(page).toHaveTitle("Manage Account");
    });
  }
}

test("hovering expanded entries cannot leave a stack of tooltips after collapse", async ({page}) => {
  await mount(page, 1280, 800, "dark");
  const nav = page.locator("aside nav");
  const tooltip = page.getByRole("tooltip");
  const collapse = page.getByRole("button", {name:"Collapse sidebar"});
  const expand = page.getByRole("button", {name:"Expand sidebar"});
  await nav.getByRole("link", {name:"Dashboard"}).hover();
  // Cross the initial tooltip delay before sweeping across more rows.
  await page.waitForTimeout(250);
  await nav.getByRole("link",{name:"DSA Sheet"}).hover();
  for (const name of ["Aptitude","Core CS","SQL","Mock Tests"]) {
    await nav.getByRole("button", {name:new RegExp(name)}).hover();
  }
  await collapse.click();
  await expand.waitFor();
  await expect(tooltip).toHaveCount(0);
  for (const name of ["Aptitude, Reasoning & Verbal","Core CS"]) {
    await nav.getByRole("button", {name:new RegExp(name)}).hover();
    await expect(tooltip).toHaveText(name + " · Coming soon");
  }
  await page.keyboard.press("Escape");
  await expect(tooltip).toHaveCount(0);
  await expand.click();
  await collapse.click();
  await expect(tooltip).toHaveCount(0);
});

for(const theme of ["dark","light"]) for(const width of [320,390,768,1024,1440,1920]){
  test("portfolio and card "+theme+" "+width,async({page})=>{
    await page.emulateMedia({reducedMotion:"reduce"});
    await mount(page,width,900,theme,"#portfolio");
    const main=page.locator("#workspace");
    await expect(main.getByText("Test Student")).toBeVisible();
    await expect(main).not.toContainText("Mira Rao");
    await expect(main.getByRole("link",{name:"Get your PrepRocket Card"})).toHaveAttribute("href","/dashboard/portfolio/card");
    expect((await geometry(page)).overflow).toBe(false);
    if(process.env.REVIEW) await main.screenshot({path:"reports/review/p-"+theme+width+".png"});
    if(width<1024)await page.getByRole("button",{name:"Open navigation"}).click();
    await expect(page.getByRole("link",{name:"Portfolio",exact:true})).toHaveAttribute("aria-current","page");
    if(width<1024)await page.keyboard.press("Escape");
    else await page.getByRole("button",{name:"Collapse sidebar"}).click();
    const day=main.getByRole("img",{name:/2026-06-30/});
    await day.focus();
    await page.keyboard.press("ArrowUp");
    await expect(main.getByRole("tooltip")).toContainText("2026-06-29");
    await page.getByLabel("Filter achievements").selectOption("LeetCode");
    await expect(main.getByText(/No verified awards/)).toBeVisible();
    await page.getByLabel("Filter achievements").selectOption("PrepRocket");
    await page.getByRole("button",{name:"View collection"}).click();
    const badge=main.getByRole("button",{name:/First Launch/});
    await badge.focus();
    await page.keyboard.press("Enter");
    await expect(page.getByRole("dialog")).toBeVisible();
    await page.keyboard.press("Escape");
    await expect(badge).toBeFocused();
    await page.goto("about:blank");
    await mount(page,width,900,theme,"#portfolio-card");
    const download=main.getByRole("button",{name:/Download PNG/});
    await expect(download).toBeEnabled();
    await expect(main.getByRole("button",{name:"Copy link"})).toBeDisabled();
    expect((await geometry(page)).overflow).toBe(false);
    if(process.env.REVIEW) await main.screenshot({path:"reports/review/c-"+theme+width+".png"});
    await main.getByRole("button",{name:"Placement Preparation"}).click();
    await expect(main.getByRole("img",{name:/Completed topics/})).toBeVisible();
    await expect(download).toBeEnabled();
    expect((await geometry(page)).overflow).toBe(false);
    if(process.env.REVIEW && width===1440) await main.screenshot({path:"reports/review/placement-"+theme+".png"});
    if(width===1440){
      const file=page.waitForEvent("download");
      await download.click();
      const {readFile}=await import("node:fs/promises");
      const png=await readFile(await (await file).path());
      expect(png.toString("ascii",1,4)).toBe("PNG");
      expect(png.readUInt32BE(16)).toBeGreaterThanOrEqual(1200);
      expect(png.toString("base64")).toBe(await main.locator("canvas").evaluate(c=>(c as HTMLCanvasElement).toDataURL().split(",")[1]));
    }
  });
}

for(const cors of [false,true]) test("avatar export CORS "+cors,async({page})=>{
  await page.route("https://images.invalid/*",route=>route.fulfill({
    headers:{"Access-Control-Allow-Origin":cors?"*":"https://different.invalid"},contentType:"image/svg+xml",path:"tools/portfolio/portrait.svg"
  }));
  await mount(page,1440,900,"dark","#portfolio-card-avatar");
  const download=page.getByRole("button",{name:"Download PNG"});
  if(cors) {
    await expect(download).toBeEnabled();
    const center=await page.locator("canvas").evaluate(c=>Array.from((c as HTMLCanvasElement).getContext("2d")!.getImageData(630,504,1,1).data));
    expect(center.slice(0,3)).toEqual([255,187,136]);
    if(process.env.REVIEW) await page.locator("canvas").screenshot({path:"reports/review/avatar.png"});
  }
  else {
    await expect(page.getByRole("alert")).toContainText("avatar");
    await expect(download).toBeDisabled();
  }
});

test("isolated populated variants render logos, skills and distinct statistics",async({page})=>{
  await page.route("**/portrait.svg",route=>route.fulfill({path:"tools/portfolio/portrait.svg"}));
  await mount(page,1440,900,"dark","#sample");
  const download=page.getByRole("button",{name:"Download PNG"});
  await expect(download).toBeEnabled();
  const card=page.locator("canvas");
  await expect(card).toHaveAccessibleName(/Mira Rao.*612.*LeetCode.*CodeChef.*Java/);
  if(process.env.REVIEW) await card.screenshot({path:"reports/review/populated.png"});
  await page.getByRole("button",{name:"Placement Preparation"}).click();
  await expect(download).toBeEnabled();
  await expect(card).toHaveAccessibleName(/Completed topics 32.*Study streak 11.*4 preparation awards.*TCS/);
  if(process.env.REVIEW) await card.screenshot({path:"reports/review/prep.png"});
});

test("dashboard platform marks load and the mission respects reduced motion",async({page})=>{
  await page.emulateMedia({reducedMotion:"reduce"});
  await mount(page,390,844,"dark");
  const mission=page.getByRole("heading",{name:"Solve five aptitude problems"}).locator("xpath=ancestor::section");
  const launch=mission.locator("svg[viewBox='0 0 300 238']");
  await expect(launch).toBeVisible();
  expect(await launch.evaluate(svg=>svg.getAnimations({subtree:true}).length)).toBe(0);
  const logos=page.locator("main li span[style*='/platforms/']");
  await expect(logos).toHaveCount(3);
  await logos.evaluateAll(nodes=>Promise.all(nodes.map(node=>{
    const image=new Image();
    image.src=getComputedStyle(node).maskImage.slice(5,-2);
    return image.decode();
  })));
  await page.getByRole("link",{name:"Review subjects"}).click();
  await expect(page.locator("#subjects")).toBeInViewport();
});

for (const [width,theme] of [[320,"light"],[1440,"dark"]] as const) {
  test("DSA sheets, progress and private notes "+theme,async({page})=>{
    await mount(page,width,900,theme,"#dsa/topic/arrays");
    const main=page.locator("#workspace");
    expect((await geometry(page)).overflow).toBe(false);
    const complete=main.getByRole("checkbox",{name:"Complete Merge 2 Sorted Arrays",exact:true});
    await complete.check();
    await expect(main.getByRole("progressbar")).toHaveAttribute("aria-valuenow","4");

    await expect(complete).toBeChecked();
    await main.getByLabel("Company",{exact:true}).selectOption("Brocade");
    await expect(main.getByRole("checkbox")).toHaveCount(1);
    const companies = main.getByRole("button",{name:"View all companies for Merge 2 Sorted Arrays"});
    await companies.click();
    const popover = page.getByRole("dialog",{name:"Associated Companies"});
    await expect(popover.getByText("Goldman Sachs")).toBeInViewport();
    await expect(popover.locator("img")).toHaveCount(3);
    await popover.locator("img").evaluateAll(images => Promise.all(images.map(img => (img as HTMLImageElement).decode())));
    await expect(popover).toBeInViewport({ratio: 1});
    await page.keyboard.press("Escape");
    await expect(companies).toBeFocused();
    await companies.click();
    await expect(popover).toBeVisible();
    await main.getByLabel("Search questions").click();
    await expect(popover).toBeHidden();
    await main.getByLabel("Search questions").fill("merge 2");
    await main.getByLabel("Difficulty",{exact:true}).selectOption("Hard");
    await expect(main.getByText(/No questions match/)).toBeVisible();
    await main.getByRole("button",{name:"Clear filters"}).click();
    await main.getByRole("button",{name:"Bookmark Merge 2 Sorted Arrays",exact:true}).click();
    await main.getByLabel("Progress filter").selectOption("Bookmarked");
    await expect(main.getByRole("checkbox")).toHaveCount(1);
    await main.getByRole("button",{name:"Notes for Merge 2 Sorted Arrays"}).click();
    await page.getByLabel("Personal notes").fill("Start from the last element");
    await page.getByRole("button",{name:"Save note"}).click();
    await main.getByRole("button",{name:"Notes for Merge 2 Sorted Arrays"}).click();
    await expect(page.getByLabel("Personal notes")).toHaveValue("Start from the last element");
    await page.keyboard.press("Escape");
    await main.getByRole("button",{name:"Revise Merge 2 Sorted Arrays"}).click();
    await main.getByRole("button",{name:"Mark reviewed"}).click();
    await expect(main.getByText(/Reviewed 1×/)).toBeVisible();
    expect((await geometry(page)).overflow).toBe(false);
  });
}

for (const [width,theme] of [[320,"dark"],[1440,"light"],[1280,"dark"]] as const) {
  test("DSA entry cards "+width+" "+theme,async({page})=>{
    await page.emulateMedia({reducedMotion:width===320?"reduce":"no-preference"});
    await mount(page,width,900,theme,"#dsa");
    const main=page.locator("#workspace");
    await expect(main.getByRole("checkbox")).toHaveCount(0);
    const cards=main.getByRole("link");
    await expect(cards).toHaveCount(3);
    for (const path of ["topic","pattern","company"]) {
      await expect(main.locator('a[data-path="'+path+'"]')).toHaveAttribute("href","/dashboard/dsa/"+path);
    }
    await expect(main.locator("img")).toHaveCount(4);
    await main.locator("img").evaluateAll(images=>Promise.all(images.map(img=>(img as HTMLImageElement).decode())));
    const [a,b,c]=await cards.evaluateAll(nodes=>nodes.map(n=>n.getBoundingClientRect().toJSON()));
    if (width>=768) {
      expect(a.top).toBe(b.top);
      expect(c.top).toBeGreaterThan(a.bottom);
      expect(Math.abs(c.x+c.width/2-(a.x+b.right)/2)).toBeLessThan(2);
    } else expect(a.bottom<b.top && b.bottom<c.top).toBe(true);
    expect((await geometry(page)).overflow).toBe(false);
  });
}

test("DSA topic selection, activity and upcoming paths",async({page})=>{
  await mount(page,768,900,"dark","#dsa/topic");
  const main=page.locator("#workspace");
  await expect(main.getByRole("link",{name:/Arrays/})).toHaveAttribute("href","/dashboard/dsa/topic/arrays");
  await expect(main.getByRole("navigation",{name:"Select a topic"}).getByRole("link")).toHaveCount(14);
  await expect(main.getByText("Today · 0 completed")).toBeVisible();
  await expect(main.getByRole("checkbox")).toHaveCount(0);
  for (const path of ["pattern","company"]) {
    await page.goto("about:blank");
    await mount(page,768,900,"dark","#dsa/"+path);
    await expect(main.getByText("Coming soon")).toBeVisible();
    await expect(main.getByRole("checkbox")).toHaveCount(0);
  }
});
