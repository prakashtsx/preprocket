import { expect, test } from "@playwright/test";

test("ordered Home and immediate actions without JavaScript", async ({ browser }) => {
  const page = await browser.newPage({ javaScriptEnabled: false });
  await page.goto("/");
  await expect(page.locator("body > header, main > section, body > footer").evaluateAll(
    nodes => nodes.map(node => node.id || node.localName)
  )).resolves.toEqual(["header", "hero", "preview", "companies", "features", "journey", "faq", "contributors", "footer"]);
  await expect(page.locator("h1")).toHaveText("Launch your career. Rise with PrepRocket.");
  const hero = page.locator("#hero");
  await expect(hero).toContainText("Your future starts here.");
  await expect(hero).toContainText("From your first line of code to your first offer letter. One platform for your entire placement journey.");
  await expect(hero).toContainText("Currently in preview · Learning features coming soon");
  const start = page.locator("#hero").getByRole("link", {name: /Start preparing/i});
  await expect(start).toBeVisible();
  await expect(start).toHaveAttribute("href", "/sign-up");
  await expect(start).toContainText("Coming soon");
  await expect(page.locator("#contributors h3")).toHaveText(["Kaish","Ravi Kishan","Vishnukant","Sonu"]);
  await expect(page.locator("#invitation")).toHaveCount(0);
  await expect(page.getByRole("link", {name:"Explore Features"})).toHaveAttribute("href","#features");
  await expect(page.locator("a button, button a, #features a")).toHaveCount(0);
  await expect(page.locator("#features").getByText("Illustrative product previews · Includes planned capabilities.")).toBeVisible();
  await expect(page.locator("#journey li h3")).toHaveText(["Start your journey", "Learn & practice", "Assess & improve", "Become placement-ready"]);
  await page.close();
});

test("hero draws the underline before the marker and links to Features", async ({ page }) => {
  await page.addInitScript(() => {
    document.addEventListener("animationstart", event => {
      const path = event.target;
      if (path instanceof SVGPathElement && path.closest("#hero .rough-annotation")) {
        path.setAttribute("data-start", String(event.timeStamp));
      }
    });
  });
  await page.goto("/");
  const underline = page.locator("#hero h1 .rough-annotation path").first();
  const marker = page.locator("#hero p .rough-annotation path").first();
  await expect(underline).toHaveCSS("stroke", "rgb(255, 152, 0)");
  await expect(marker).toHaveCSS("stroke", "rgb(135, 206, 250)");
  await expect(marker).toHaveAttribute("data-start", /./);
  const started = await underline.getAttribute("data-start");
  expect(Number(started)).toBeGreaterThan(0);
  expect(Number(await marker.getAttribute("data-start"))).toBeGreaterThan(Number(started));
  await page.getByRole("link", {name:"Explore Features"}).press("Enter");
  await expect(page).toHaveURL(/#features$/);
  await expect(page.locator("#features h2")).toBeInViewport();
  await page.evaluate(() => window.scrollTo(0, 0));
  await expect(underline).toBeAttached();
  await expect(underline).toHaveAttribute("data-start", started!);
});

test("failed illustration retains explanation and space", async ({ page }) => {
  await page.route("**/dashboard-preview.svg", route => route.abort());
  await page.goto("/");
  await expect(page.locator("#preview")).toContainText("Illustrative dashboard preview");
  await expect(page.locator("#preview")).toContainText("study plan");
  await expect(page.locator("#preview img")).toBeVisible();
  await expect.poll(() => page.locator("#preview img").evaluate(img =>
    img instanceof HTMLImageElement && img.complete && !img.naturalWidth)).toBe(true);
});

test("motion controls, Features target and keyboard FAQ", async ({page}) => {
  await page.goto("/");
  const track = page.locator("#companies .animate-marquee").first();
  await expect(page.locator("#companies ul:not([aria-hidden])").first()).toBeVisible();
  await expect(page.locator("#companies").getByRole("list")).toHaveCount(1);
  await expect(track).toHaveCSS("animation-play-state","running");
  await page.getByRole("navigation", {name:"Main"}).getByRole("link", {name:"Features"}).click();
  await expect(page).toHaveURL(/#features$/);
  await expect.poll(() => page.locator("#features").evaluate(el => el.getBoundingClientRect().top)).toBeGreaterThanOrEqual(72);
  const questions = page.locator("#faq [data-slot=accordion-trigger]");
  await expect(questions).toHaveCount(8);
  await expect(page.locator("#faq [aria-expanded=true]")).toHaveCount(0);
  for (const question of await questions.all()) {
    await question.press("Enter");
    await expect(question).toHaveAttribute("aria-expanded","true");
    await expect(page.locator("#faq [role=region]:visible")).toHaveCount(1);
    await expect(page.locator("#faq [data-question]")).toBeVisible();
    await question.press("Space");
    await expect(question).toHaveAttribute("aria-expanded","false");
  }
});

for (const theme of ["dark","light"]) {
  test(theme + " static layout across supported widths", async ({page}) => {
    await page.emulateMedia({reducedMotion:"reduce"});
    await page.addInitScript(mode => localStorage.setItem("preprocket-theme", mode),theme);
    await page.goto("/");
    await expect(page.locator("html")).toHaveClass(new RegExp(theme));
    await page.evaluate(() => document.fonts.ready);
    for (const width of [320,390,768,1440]) {
      await page.setViewportSize({width,height:900});
      await expect(page.locator("#companies li:visible")).toHaveCount(9);
      const strip = page.locator("#companies > div");
      if (theme === "dark") {
        await expect(strip).toHaveCSS("background-color", "rgba(0, 0, 0, 0)");
        await expect(strip.locator("img").first()).toHaveCSS("filter", /invert/);
      } else {
        await expect(strip.locator("img").first()).toHaveCSS("filter", "none");
      }
      await expect(page.locator("#companies button")).toBeHidden();
      await expect(page.locator("#companies .animate-marquee")).toHaveCount(0);
      const marks = page.locator("#hero .rough-annotation[aria-hidden=true]");
      await expect(marks).toHaveCount(2);
      expect(await marks.evaluateAll(nodes => nodes.every(svg =>
        !svg.getAnimations({subtree:true}).length && Array.from(svg.querySelectorAll("path")).every(path => {
          const box = path.getBoundingClientRect();
          return box.left >= 0 && box.right <= innerWidth;
        })
      ))).toBe(true);
      await expect(page.locator("#hero pattern")).toHaveCount(1);
      await expect(page.getByRole("button", {name: /connection animation/})).toBeHidden();
      const connections = page.locator("#hero [data-connections] path");
      await expect(connections).toHaveCount(4);
      await expect(connections.first()).toHaveCSS("animation-name", "none");
      const artwork = await page.locator("#hero img").boundingBox();
      const layer = await page.locator("#hero [data-connections]").boundingBox();
      expect(layer?.width).toBeCloseTo(artwork!.width, 1);
      expect(layer?.x).toBeCloseTo(artwork!.x, 1);
      await expect(page.locator("#journey [data-pulse]")).toHaveCSS("animation-name","none");
      await expect(page.locator("#journey li")).toHaveCount(4);
      await expect(page.locator("#journey li h3").first()).toHaveCSS("font-family", /Caveat/i);
      expect(await page.locator("#journey li").evaluateAll(items => items.every(item => {
        const parent = item.getBoundingClientRect();
        return Array.from(item.querySelectorAll("p,h3")).every(el => {
          const box = el.getBoundingClientRect();
          return box.left >= parent.left && box.right <= parent.right && el.scrollWidth <= el.clientWidth;
        });
      }))).toBe(true);
      expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBe(width);
      await expect(page.locator("#preview img")).toBeVisible();
      if (process.env.HOME_REVIEW && (width === 390 || width === 1440)) {
        await page.locator("#preview img").evaluate(img => (img as HTMLImageElement).decode());
        await page.addStyleTag({content: "nextjs-portal { display:none !important }"});
        await page.screenshot({path:"reports/home/revision/full-"+(width === 390 ? "mobile-" : "desktop-")+theme+".png",fullPage:true});
        await page.locator("#hero img").evaluate(img => (img as HTMLImageElement).decode());
        const hero = await page.locator("#hero").boundingBox();
        if (!hero) throw new Error("Missing hero");
        await page.screenshot({path:"reports/home/revision/"+(width === 390 ? "mobile-" : "desktop-")+theme+".png", clip:{x:0,y:0,width,height:Math.ceil(hero.y + hero.height)},fullPage:true});
      }
    }
  });
}

test("floating navigation follows Home and Features and labels future account access", async ({ page }) => {
  await page.goto("/");
  const main = page.getByRole("navigation", {name: "Main"});
  const home = main.getByRole("link", {name: "Home"});
  const features = main.getByRole("link", {name: "Features"});
  await expect(home).toHaveAttribute("aria-current", "page");
  await expect(home).not.toHaveCSS("background-color", "rgba(0, 0, 0, 0)");
  await page.locator("#hero figure").scrollIntoViewIfNeeded();

  await features.focus();
  await expect(main.getByRole("tooltip", {name: "Features"})).toBeVisible();
  await features.press("Enter");
  await expect(features).toHaveAttribute("aria-current", "location");
  await page.evaluate(() => scrollTo(0, 0));
  await expect(home).toHaveAttribute("aria-current", "page");
  await expect(page.locator("#hero li")).toHaveCount(6);
  for (const width of [1440, 320]) {
    await page.setViewportSize({width, height: 800});
    if (width === 320) await page.getByRole("button", {name:"Open navigation"}).click();
    const scope = width === 320 ? page.getByRole("dialog") : page.locator("header");
    await expect(scope.getByRole("link", {name:"Sign In"})).toHaveAttribute("href","/sign-in");
    await expect(scope.getByRole("link", {name:"Get Started"})).toHaveAttribute("href","/sign-up");
    const signIn = scope.getByRole("link", {name: "Sign In"});
    await signIn.focus();
    await expect(signIn).toHaveAccessibleDescription(/coming soon/i);
    await expect(scope.getByRole("tooltip")).toBeVisible();
    if (width === 1440) {
      await page.keyboard.press("Escape");
      await expect(scope.getByRole("tooltip")).toBeHidden();
    }
    expect(await scope.evaluate(el => el.scrollWidth <= el.clientWidth)).toBe(true);
  }
  await page.keyboard.press("Escape");
  await expect(page.getByRole("button", {name:"Open navigation"})).toBeFocused();
});

for (const theme of ["dark", "light"]) {
  test(theme + " header covers scrolling content through the footer and back", async ({ page }) => {
    await page.addInitScript(mode => localStorage.setItem("preprocket-theme", mode), theme);
    await page.emulateMedia({ reducedMotion: "reduce" });
    await page.goto("/");
    await page.evaluate(() => document.fonts.ready);
    const header = page.getByRole("banner");
    const pill = header.locator(":scope > div");
    for (const width of [320, 390, 768, 1024, 1440]) {
      await page.setViewportSize({width, height: 900});
      await page.evaluate(() => new Promise<void>(resolve => requestAnimationFrame(() => requestAnimationFrame(() => resolve()))));
      const end = await page.evaluate(() => document.documentElement.scrollHeight - innerHeight);
      for (const [label, y] of [["top", 0], ["middle", end / 2], ["bottom", end], ["up", 500], ["return", 0]] as const) {
        if (label === "bottom") await page.evaluate(() => scrollTo(0, document.documentElement.scrollHeight));
        else await page.evaluate(top => window.scrollTo(0, top), y);
        await expect(pill).toBeInViewport({ratio: 1});
        const box = await pill.boundingBox();
        expect(box?.y).toBe(16);
        expect(box?.height).toBe(64);
        expect(box?.width).toBeLessThanOrEqual(1240);
        expect(await header.evaluate(el => {
          const background = getComputedStyle(el).backgroundColor;
          return background === getComputedStyle(document.body).backgroundColor &&
            el.scrollWidth === innerWidth && document.documentElement.scrollWidth === innerWidth &&
            [1, innerWidth / 2, innerWidth - 1].every(x =>
              [2, 15, 48, 84].every(y => el.contains(document.elementFromPoint(x, y))));
        })).toBe(true);
        if (label === "bottom") await expect(page.locator("footer")).toBeInViewport();
        if (process.env.NAV_REVIEW && [390,1440].includes(width) && !["up","return"].includes(label)) {
          await page.screenshot({path: `reports/navbar/${width}-${theme}-${label}.png`});
        }
      }
      for (const id of ["features", "faq"]) {
        await page.evaluate(anchor => { location.hash = anchor; }, id);
        await expect(page).toHaveURL(new RegExp("#" + id + "$"));
        await expect.poll(() => page.locator("#" + id).evaluate(el => {
          const y = el.getBoundingClientRect().top;
          return y >= 88 && y < innerHeight;
        })).toBe(true);
      }
    }
  });
}

test("hero dashes flow toward the logo and respect viewport pauses", async ({page}) => {
  await page.goto("/");
  const lines = page.locator("#hero [data-connections] path");
  await page.locator("#hero figure").scrollIntoViewIfNeeded();
  await expect(lines).toHaveCount(4);
  for (const line of await lines.all()) {
    await expect(line).toHaveCSS("stroke-linecap", "round");
    await expect(line).toHaveCSS("animation-timing-function", "linear");
    await expect(line).toHaveCSS("animation-iteration-count", "infinite");
    await expect(line).toHaveCSS("animation-play-state", "running");
  }
  const line = lines.first();
  const offset = () => line.evaluate(el => getComputedStyle(el).strokeDashoffset);
  const initial = await offset();
  await expect.poll(offset).not.toBe(initial);
  await expect(line).toHaveCSS("animation-play-state", "running");
  await page.evaluate(() => window.scrollTo(0, document.body.scrollHeight));
  await expect(line).toHaveCSS("animation-play-state", "paused");
  await page.locator("#hero figure").scrollIntoViewIfNeeded();
  await expect(line).toHaveCSS("animation-play-state", "running");
  await page.emulateMedia({reducedMotion:"reduce"});
  await expect(line).toHaveCSS("animation-name", "none");
});

test("company showcase loops with equal gaps and pauses independently on hover", async ({page}) => {
  await page.goto("/");
  const section = page.locator("#companies");
  await section.scrollIntoViewIfNeeded();
  await expect(section.getByRole("heading")).toHaveText("Prepare for your next opportunity.");
  await expect(section.getByRole("listitem")).toHaveCount(9);
  await expect(section).toContainText("no affiliation");
  const logos = section.getByRole("img");
  await expect(logos).toHaveCount(9);
  await expect.poll(() => logos.evaluateAll(images => images.every(image =>
    image instanceof HTMLImageElement && image.alt && image.complete && image.naturalWidth > 0
  ))).toBe(true);
  const tracks = section.locator(".animate-marquee");
  const first = tracks.first();
  await expect(first).toHaveCSS("animation-iteration-count","infinite");
  await expect(first).toHaveCSS("animation-timing-function","linear");
  const position = () => first.evaluate(el => getComputedStyle(el).transform);
  const before = await position();
  await expect.poll(position).not.toBe(before);
  await first.locator("..").hover();
  await expect(first).toHaveCSS("animation-play-state","paused");
  const gap = await tracks.evaluateAll(els => {
    const bounds = els.slice(0,2).map(el => el.getBoundingClientRect());
    return [bounds[1].left - bounds[0].right, parseFloat(getComputedStyle(els[0].querySelector("ul")!).columnGap)];
  });
  expect(gap[0]).toBeCloseTo(gap[1], 1);
  await section.getByRole("heading").hover();
  await expect(first).toHaveCSS("animation-play-state","running");
  await expect(section.getByRole("button")).toHaveCount(0);
});

test("all ten illustrative demos are local and keyboard operable", async ({page}) => {
  await page.emulateMedia({reducedMotion:"reduce"});
  await page.goto("/#features");
  const section = page.locator("#features");
  const demo = section.locator("#feature-preview");
  const button = (name: string) => section.getByRole("button", {name, exact:true});
  const select = async (name: string) => {
    await button(name).press("Enter");
    await expect(button(name)).toHaveAttribute("aria-pressed","true");
    await expect(demo.getByRole("heading", {name, exact:true})).toBeVisible();
  };
  await expect(button("DSA Practice")).toHaveAttribute("aria-pressed","true");
  await expect(demo).toContainText("Found at index 3");
  await button("Replay").click();
  await expect(demo).toContainText("O(log n)");
  await select("Core CS");
  for (const subject of ["Operating Systems","Computer Networks","SQL","Object-Oriented Programming","Database Management Systems"]) {
    await button(subject).click();
    await expect(button(subject)).toHaveAttribute("aria-pressed","true");
  }
  for (const [title,wrong,right] of [["Aptitude","40","60"],["Logical Reasoning","24","30"],["Verbal Ability","She go to college.","She goes to college."]]) {
    await select(title);
    await button(wrong).click();
    await expect(demo.getByRole("status")).toContainText("Try again");
    await button(right).click();
    await expect(demo.getByRole("status")).toContainText("Correct");
  }
  await select("Company Prep");
  await expect(demo).toContainText("HR interview");
  await select("Mock Tests");
  await button("Start timer").click();
  await expect(demo).toContainText("00:59");
  await button("Stop timer").click();
  await button("Reset timer").click();
  await expect(demo).toContainText("01:00");
  await button("60").click();
  await button("Question 2, pending").click();
  await button("Question 1, answered").click();
  await expect(button("60")).toHaveAttribute("aria-pressed","true");
  await select("Interview Prep");
  await button("HR").click();
  await expect(demo).toContainText("team");
  await select("Progress Analytics");
  await expect(demo).toContainText("75%");
  await select("Notes & Revision");
  await button("Bookmark").click();
  await expect(demo.getByRole("status")).toContainText("Saved");
  await demo.getByRole("checkbox").first().check();
  await select("DSA Practice");
  await select("Notes & Revision");
  await expect(demo.getByRole("checkbox").first()).not.toBeChecked();
});

test("Ripple keeps its clock across selection and respects viewport and motion preferences", async ({page}) => {
  await page.goto("/#features");
  const ring = page.locator("[data-ripple] > div").first();
  await expect(ring).toHaveCSS("animation-play-state","running");
  const animation = await ring.evaluateHandle(el => el.getAnimations()[0]);
  const time = () => animation.evaluate(a => Number(a.currentTime));
  const before = await time();
  const first = page.getByRole("button", {name:"DSA Practice"});
  await first.focus();
  await first.press("ArrowDown");
  await expect(page.getByRole("button",{name:"Core CS"})).toBeFocused();
  await expect.poll(time).toBeGreaterThan(before);
  expect(await ring.evaluate((el,a) => el.getAnimations()[0] === a, animation)).toBe(true);
  await expect(ring).toHaveCSS("animation-play-state","running");
  await page.evaluate(() => scrollTo(0,0));
  await expect(ring).toHaveCSS("animation-play-state","paused");
  await page.emulateMedia({reducedMotion:"reduce"});
  await expect(ring).toHaveCSS("animation-name","none");
});

for (const theme of ["dark","light"]) {
  test(theme + " explorer keeps the active choice visible and the preview stable", async ({page}) => {
    const errors: string[] = [];
    page.on("pageerror", error => errors.push(error.message));
    await page.emulateMedia({reducedMotion:"reduce"});
    await page.addInitScript(mode => localStorage.setItem("preprocket-theme",mode),theme);
    await page.goto("/#features");
    await page.evaluate(() => document.fonts.ready);
    expect(errors).toEqual([]);
    const choices = page.getByRole("group",{name:"Workspace previews"}).getByRole("button");
    await expect(choices).toHaveCount(10);
    const preview = page.locator("#feature-preview");
    // Wait for the server-rendered entrance offset to clear before measuring overflow.
    await expect(preview.locator(":scope > div:last-child")).toHaveCSS("transform", "none");
    for (const width of [320,390,768,1440]) {
      await page.setViewportSize({width,height:900});
      const height = (await preview.boundingBox())!.height;
      for (const option of await choices.all()) {
        await option.click();
        await expect(option).toHaveAttribute("aria-pressed","true");
        await expect(option).toBeInViewport({ratio:0.98});
        expect((await preview.boundingBox())!.height).toBe(height);
        expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBe(width);
        expect(await preview.evaluate(el => el.scrollWidth <= el.clientWidth &&
          el.lastElementChild!.scrollWidth <= el.lastElementChild!.clientWidth)).toBe(true);
      }
    }
  });
}

test("journey wave follows the four icons and pauses with its highlights", async ({page}) => {
  await page.goto("/");
  const section = page.locator("#journey");
  await section.scrollIntoViewIfNeeded();
  await page.evaluate(() => document.fonts.ready);
  await expect(section.locator("h2 .rough-annotation")).toHaveCount(1);
  await expect(section.getByText("to possibility.", {exact:true}).last()).toHaveCSS("font-family",/Caveat/i);
  const pulse = section.locator("[data-pulse]");
  await expect(pulse).toHaveCSS("animation-play-state","running");
  await expect(section.locator("ol li")).toHaveCount(4);
  for (const width of [320,390,768,1440]) {
    await page.setViewportSize({width,height:900});
    await section.scrollIntoViewIfNeeded();
    await expect.poll(() => section.evaluate(el => {
      const path = el.querySelector<SVGPathElement>("[data-pulse]")!;
      const frame = path.ownerSVGElement!.getBoundingClientRect();
      return Math.max(...Array.from(el.querySelectorAll("[data-stage]"), (icon,i) => {
        const point = path.getPointAtLength(path.getTotalLength()*i/3);
        const box = icon.getBoundingClientRect();
        return Math.hypot(frame.x+point.x-box.x-box.width/2,frame.y+point.y-box.y-box.height/2);
      }));
    })).toBeLessThan(2);
  }
  await page.evaluate(() => scrollTo(0,0));
  await expect(pulse).toHaveCSS("animation-play-state","paused");
  await section.scrollIntoViewIfNeeded();
  await expect(pulse).toHaveCSS("animation-play-state","running");
});

test("FAQ keeps one answer open and pauses mascot movement", async ({page}) => {
  await page.goto("/#faq");
  const faq = page.locator("#faq");
  const image = faq.getByRole("img");
  await expect(image).toHaveAttribute("loading","lazy");
  await image.evaluate(el => (el as HTMLImageElement).decode());
  const float = faq.locator("[data-float]");
  await expect(float).toHaveCSS("animation-play-state","running");
  const first = faq.getByRole("button", {name:"What is PrepRocket?"});
  await first.press("Enter");
  await first.press("ArrowDown");
  const next = faq.getByRole("button", {name:"Is PrepRocket free to use?"});
  await expect(next).toBeFocused();
  await next.press("Space");
  await expect(first).toHaveAttribute("aria-expanded","false");
  await expect(next).toHaveAttribute("aria-expanded","true");
  await expect(faq.getByRole("region")).toHaveCount(1);
  await expect(float).toHaveCSS("animation-play-state","running");
  await page.evaluate(() => scrollTo(0,0));
  await expect(float).toHaveCSS("animation-play-state","paused");
  await page.emulateMedia({reducedMotion:"reduce"});
  await expect(float).toHaveCSS("animation-name","none");
  for (const width of [320,390,768,1440]) {
    await page.setViewportSize({width,height:900});
    await image.scrollIntoViewIfNeeded();
    const box = (await image.boundingBox())!;
    expect(box.width/box.height).toBeCloseTo(1312/1199,2);
    expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBe(width);
    await expect(image).toHaveCSS("object-fit","contain");
  }
});

test("four contributors have the supplied images, responsive masks and no unverified links", async ({page}) => {
  await page.goto("/#contributors");
  const section = page.locator("#contributors");
  await section.scrollIntoViewIfNeeded();
  const photos = section.getByRole("img");
  await expect(photos).toHaveCount(4);
  await expect(section.getByRole("link")).toHaveCount(0);
  await expect(section.locator("article h3 + span")).toHaveText([
    "GATE 2026 (1000 RANK)", "TCS NQT Prime Selected", "Placed in inTimeTec", "Startup Founder",
  ]);
  for (const [i,file] of ["kaish","ravi","vishnu","sonu"].entries()) {
    const photo = photos.nth(i);
    await expect(photo).toHaveAttribute("loading","lazy");
    await photo.evaluate(el => (el as HTMLImageElement).decode());
    expect(await photo.evaluate(el => new URL((el as HTMLImageElement).currentSrc).searchParams.get("url"))).toBe("/"+file+".png");
  }
  const portraits = section.locator("[data-portrait]");
  await portraits.first().hover();
  await expect.poll(() => photos.first().evaluate(el => getComputedStyle(el).scale)).not.toBe("none");
  await page.emulateMedia({reducedMotion:"reduce"});
  await expect(photos.first()).toHaveCSS("scale","none");
  for (const width of [320,390,768,1440]) {
    await page.setViewportSize({width,height:900});
    const dimensions = await portraits.evaluateAll(els => els.map(el => {
      const box = el.getBoundingClientRect();
      return {height:box.height,y:box.y,clip:getComputedStyle(el).clipPath};
    }));
    expect(new Set(dimensions.map(d => d.clip)).size).toBe(4);
    expect(new Set(dimensions.map(d => d.height)).size).toBe(1);
    expect(new Set(dimensions.map(d => Math.round(d.y))).size).toBe(width === 1440 ? 1 : width === 320 ? 4 : 2);
    expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBe(width);
  }
});

test("footer streams meteors and keeps only legal links", async ({page}) => {
  await page.emulateMedia({reducedMotion:"no-preference"});
  await page.goto("/");
  await expect(page.locator("svg.lucide-pause")).toHaveCount(0);
  await expect(page.getByRole("button",{name:/^(pause|resume)\b/i})).toHaveCount(0);
  const footer = page.getByRole("contentinfo");
  const meteor = footer.locator("[data-meteors] > span").first();
  await expect(meteor).toHaveCSS("animation-play-state","paused");
  await expect(footer.getByRole("link")).toHaveText(["Privacy Policy", "Terms of Service"]);
  await expect(footer.getByRole("link").first()).toHaveAttribute("href","/privacy");
  await expect(footer.getByRole("link").last()).toHaveAttribute("href","/terms");
  await footer.scrollIntoViewIfNeeded();
  await expect(meteor).toHaveCSS("animation-play-state","running");
  await expect(meteor).toHaveCSS("animation-iteration-count","infinite");
  await expect(meteor).toHaveCSS("pointer-events","none");
  const trails = footer.locator("[data-meteors] > span");
  await expect.poll(() => trails.evaluateAll(nodes => nodes.some(node => {
    const {x,y} = node.getBoundingClientRect();
    return x > 0 && x < innerWidth && y > node.parentElement!.getBoundingClientRect().top + 20 && y < innerHeight;
  }))).toBe(true);
  const position = () => meteor.evaluate(el => getComputedStyle(el).transform);
  const initial = await position();
  await expect.poll(position).not.toBe(initial);
  await expect(meteor).toHaveCSS("animation-play-state","running");
  await page.evaluate(() => scrollTo({top:0,behavior:"instant"}));
  await expect(meteor).toHaveCSS("animation-play-state","paused");
  await footer.scrollIntoViewIfNeeded();
  await expect(meteor).toHaveCSS("animation-play-state","running");
  await footer.getByRole("link").first().focus();
  await page.keyboard.press("Tab");
  await expect(footer.getByRole("link").last()).toBeFocused();
});

test("static footer fits every viewport with reduced motion", async ({page}) => {
  await page.emulateMedia({reducedMotion:"reduce"});
  await page.goto("/");
  await page.evaluate(() => document.fonts.ready);
  const footer = page.getByRole("contentinfo");
  for (const width of [320,390,768,1440]) {
    await page.setViewportSize({width,height:850});
    await footer.scrollIntoViewIfNeeded();
    await expect(footer.locator("p")).toHaveText("PrepRocket");
    expect(await footer.locator("p").evaluate(el=>el.scrollWidth <= el.clientWidth)).toBe(true);
    await expect(footer.locator("[data-meteors]")).toBeHidden();
  }
});
