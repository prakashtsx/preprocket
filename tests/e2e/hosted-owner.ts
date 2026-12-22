import type {useClerk} from "@clerk/nextjs";
declare global { interface Window { Clerk: ReturnType<typeof useClerk> } }
import {createClerkClient} from "@clerk/nextjs/server";
import type {Page} from "@playwright/test";
import {profileTestTarget} from "../profile-test-target";

// Use a fresh in-memory browser context. Never put tickets in navigation URLs or traces.
export async function signInSynthetic(page:Page, owner:"A"|"B") {
  const app=profileTestTarget(process.env);
  const userId=process.env["PREPROCKET_SYNTHETIC_"+owner];
  if(!process.env.CLERK_SECRET_KEY?.startsWith("sk_test_") || !userId ||
      process.env.PREPROCKET_SYNTHETIC_A===process.env.PREPROCKET_SYNTHETIC_B)
    throw new Error("Select distinct authorized development identities.");
  const clerk=createClerkClient({secretKey:process.env.CLERK_SECRET_KEY});
  try {
    const user=await clerk.users.getUser(userId);
    if(user.privateMetadata.preprocketSynthetic!==true) throw new Error();
    const testing=await clerk.testingTokens.createTestingToken();
    await page.route(process.env.PREPROCKET_CLERK_ISSUER+"/v1/**",route=>{
      const url=new URL(route.request().url());
      url.searchParams.set("__clerk_testing_token",testing.token);
      return route.continue({url:url.href});
    });
    await page.goto(app+"/sign-in");
    await page.waitForFunction(()=>window.Clerk?.loaded);
    if(new URL(page.url()).origin!==app) throw new Error();
    const ticket=await clerk.signInTokens.createSignInToken({userId,expiresInSeconds:60});
    const matched=await page.evaluate(async ({token,userId})=>{
      const clerk=window.Clerk;
      const attempt=await clerk.client?.signIn.create({strategy:"ticket",ticket:token});
      if(!attempt?.createdSessionId) return false;
      await clerk.setActive({session:attempt.createdSessionId});
      return clerk.user?.id===userId;
    },{token:ticket.token,userId});
    if(!matched) throw new Error();
  } catch {
    throw new Error("Synthetic browser sign-in failed.");
  }
}
