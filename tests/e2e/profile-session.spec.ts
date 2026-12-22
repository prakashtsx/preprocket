import {test,expect} from "@playwright/test";
import {signInSynthetic} from "./hosted-owner";

test("sign-out clears profile drafts including on history navigation",async({page})=>{
  await signInSynthetic(page,"B");
  await page.goto("/dashboard/portfolio");
  await page.getByRole("button",{name:"Edit profile"}).click();
  await page.getByLabel("Biography").fill("Discarded synthetic draft");
  await page.evaluate(async()=>{await window.Clerk.signOut()});
  await page.goto("/");
  await page.goBack();
  await expect(page.getByLabel("Biography")).toHaveCount(0);
  await expect(page.getByRole("button",{name:"Edit profile"})).toHaveCount(0);
});
