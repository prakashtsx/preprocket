import {afterEach, beforeEach, expect, test, vi} from "vitest";
import {runProfile} from "@/lib/supabase/server";

const {auth, getSession, currentUser, getToken, profileEnv} = vi.hoisted(() => ({
  auth:vi.fn(), getSession:vi.fn(), currentUser:vi.fn(), getToken:vi.fn(), profileEnv:vi.fn(),
}));
vi.mock("server-only",()=>({}));
vi.mock("@/lib/supabase/env",()=>({profileEnv}));
vi.mock("@clerk/nextjs/server",()=>({auth,currentUser,clerkClient:async()=>({sessions:{getSession}})}));
const bound = {userId:"a", sessionId:"one"};
const issuer = "https://test.example";
const config = {origin:"https://test.supabase.co",issuer,gate:"test-gate",key:"sb_publishable_test",environment:"development"};
const token = (claims={}) => "header."+Buffer.from(JSON.stringify({
  iss:issuer,sub:"a",sid:"one",exp:Date.now()/1000+60,role:"authenticated",...claims,
})).toString("base64url")+".signature";
const fetchMock=vi.fn();
beforeEach(()=>{
  vi.stubGlobal("fetch",fetchMock);
  vi.stubEnv("PREPROCKET_PROFILE_ENABLED","true");
  auth.mockResolvedValue({...bound,getToken});
  getToken.mockResolvedValue(token());
  getSession.mockResolvedValue({status:"active",id:"one",userId:"a"});
  currentUser.mockResolvedValue({id:"a",updatedAt:1000,primaryEmailAddress:{verification:{status:"verified"}}});
  profileEnv.mockReturnValue(config);
  fetchMock.mockResolvedValue(new Response('{"missing":true}',{headers:{"content-type":"application/json"}}));
});
afterEach(()=>{vi.resetAllMocks();vi.unstubAllGlobals();vi.unstubAllEnvs()});
test("sends only an authorized fixed POST, checks again on retry",async()=>{
  expect(await runProfile(bound,{kind:"read"})).toEqual({status:"ok",profile:null,refresh:true});
  const [url,init]=fetchMock.mock.calls[0];
  expect(String(url)).toBe(config.origin+"/rest/v1/rpc/read_my_profile");
  expect(init).toMatchObject({method:"POST",cache:"no-store",redirect:"error"});
  const headers=new Headers(init.headers);
  expect(headers.get("x-preprocket-profile-gate")).toBe(config.gate);
  expect(headers.get("content-profile")).toBe("api");
  expect(headers.get("authorization")).toBe("Bearer "+await getToken());
  getSession.mockResolvedValue({userId:"a",id:"one",status:"revoked"});
  expect((await runProfile(bound,{kind:"ensure"})).status).toBe("denied");
  expect(fetchMock).toHaveBeenCalledTimes(1);
});
test.each([{iss:"other"},{sub:"other"},{sid:"two"},{exp:1},{role:"anon"}])("denies inconsistent token %#",async change=>{
  getToken.mockResolvedValue(token(change));
  expect((await runProfile(bound,{kind:"read"})).status).toBe("denied");
  expect(fetchMock).not.toHaveBeenCalled();
});
test("denies switched sessions, failed verification and missing config",async()=>{
  await runProfile({...bound,sessionId:"old"},{kind:"read"});
  getToken.mockRejectedValueOnce(new Error("unavailable"));
  await runProfile(bound,{kind:"read"});
  currentUser.mockResolvedValueOnce({id:"a",primaryEmailAddress:null});
  await runProfile(bound,{kind:"read"});
  profileEnv.mockReturnValue(null);
  await runProfile(bound,{kind:"read"});
  expect(fetchMock).not.toHaveBeenCalled();
});
test("does not infer absence or replay failed requests",async()=>{
  fetchMock.mockResolvedValue(new Response("error",{status:503}));
  expect((await runProfile(bound,{kind:"read"})).status).toBe("unavailable");
  expect(fetchMock).toHaveBeenCalledTimes(1);
});
test("an empty HTTP result never triggers initialization",async()=>{
  fetchMock.mockResolvedValue(new Response(null,{status:204}));
  expect((await runProfile(bound,{kind:"read"})).status).toBe("unavailable");
});
test("does not follow a redirect or propagate the destination",async()=>{
  fetchMock.mockResolvedValue(new Response(null,{status:307,headers:{location:"https://other.example"}}));
  expect((await runProfile(bound,{kind:"read"})).status).toBe("unavailable");
  expect(fetchMock).toHaveBeenCalledTimes(1);
  expect(fetchMock.mock.calls[0][1].redirect).toBe("error");
});
test("missing native integration withholds profile traffic without falsely expiring Clerk",async()=>{
  getToken.mockResolvedValue(token({role:undefined}));
  expect((await runProfile(bound,{kind:"read"})).status).toBe("unavailable");
  expect(fetchMock).not.toHaveBeenCalled();
});
test("the update RPC passes only normalized fields including explicit clearing",async()=>{
  const {blank}=await import("@/features/profile/validation");
  fetchMock.mockResolvedValue(new Response(JSON.stringify({
    fields:blank,revision:2,display_name:null,avatar_url:null,
    identity_updated_at:new Date(1000).toISOString(),created_at:new Date(500).toISOString(),
    updated_at:new Date(1500).toISOString(),
  }),{headers:{"content-type":"application/json"}}));
  const result=await runProfile(bound,{kind:"update",revision:1,fields:blank});
  expect(result.status).toBe("ok");
  const [url,init]=fetchMock.mock.calls[0];
  expect(url).toBe(config.origin+"/rest/v1/rpc/update_my_profile");
  expect(JSON.parse(init.body)).toEqual({p_revision:1,...Object.fromEntries(
    Object.entries(blank).map(([key,value])=>["p_"+key,value]))});
});

test("DSA checks the question bank, active session and response before displaying private data", async ()=>{
  const {practice} = await import("@/features/dsa/server");
  const change={id:"merge-sorted-array",revision:0,completed:true,bookmarked:false,revisit:false,note:"",reviewed:false};
  expect((await practice(bound,{...change,id:"invalid/id"})).status).toBe("invalid");
  expect((await practice(bound,{...change,owner_id:"b"})).status).toBe("invalid");
  expect((await practice({...bound,sessionId:"old"},change)).status).toBe("denied");
  expect(fetchMock).not.toHaveBeenCalled();
  const data={topics:[],questions:[],entries:[],today:"2026-12-25",activity:{},zone:"UTC"};
  fetchMock.mockResolvedValueOnce(Response.json(data));
  expect(await practice(bound,change)).toEqual({status:"ok",data});
  const [url,init]=fetchMock.mock.calls[0];
  expect(url).toBe(config.origin+"/rest/v1/rpc/my_dsa");
  expect(JSON.parse(init.body)).toEqual({p_change:change});
  expect(new Headers(init.headers).get("x-preprocket-profile-gate")).toBe(config.gate);
  expect((await practice(bound)).status).toBe("unavailable");
  getSession.mockResolvedValue({userId:"a",id:"one",status:"revoked"});
  expect((await practice(bound,change)).status).toBe("denied");
  expect(fetchMock).toHaveBeenCalledTimes(2);
});
