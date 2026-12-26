import {test,expect} from "@playwright/test";

test.use({trace:"off", screenshot:"off", video:"off"});
test("private workspace is absent on anonymous entry", async ({page})=>{
  await page.goto("/dashboard");
  await expect(page).toHaveURL(/\/sign-in/);
  await expect(page.getByText("Daily mission")).toHaveCount(0);
});

test("anonymous portfolio requests cannot see the private profile", async ({page}) => {
  await page.goto("/dashboard/portfolio");
  await expect(page).toHaveURL(/\/sign-in/);
  await expect(page.getByRole("heading", {name:"Coding portfolio"})).toHaveCount(0);
});

test("anonymous card requests redirect without showing download",async ({page})=>{
  await page.goto("/dashboard/portfolio/card");
  await expect(page).toHaveURL(/\/sign-in/);
  await expect(page.getByText("#PrepRocketCard")).toHaveCount(0);
});

test("anonymous DSA requests redirect without rendering notes",async ({page})=>{
  await page.goto("/dashboard/dsa");
  await expect(page).toHaveURL(/\/sign-in/);
  await expect(page.getByRole("heading",{name:"DSA Sheets"})).toHaveCount(0);
});
