import test from 'node:test';
import assert from 'node:assert/strict';
import {ISSUER,RESOURCE,METADATA,resourceMetadata,challenge,createOAuthVerifier,oauthConfig} from '../server/mcp-oauth.mjs';
import {createMcpHandler} from '../server/mcp.mjs';
const env={CAPITAL_SIGNAL_OAUTH_ENABLED:'true',CAPITAL_SIGNAL_SUPABASE_PUBLISHABLE_KEY:'sb_publishable_test',CAPITAL_SIGNAL_OAUTH_CLIENT_IDS:'capital-client',CAPITAL_SIGNAL_OAUTH_PLAN_SUBJECTS:'plan-user',CAPITAL_SIGNAL_OAUTH_RENDER_SUBJECTS:'render-user'};
const claims={iss:ISSUER,aud:RESOURCE,role:'authenticated',sub:'render-user',client_id:'capital-client',exp:2000000000};
const jwt=c=>['e30',Buffer.from(JSON.stringify(c)).toString('base64url'),'testsignature'].join('.');
const clock=()=>1900000000000;
test('resource metadata and challenge bind exact resource',()=>{assert.equal(resourceMetadata().resource,RESOURCE);assert.deepEqual(resourceMetadata().authorization_servers,[ISSUER]);assert.ok(challenge().includes(METADATA));assert.ok(challenge(true).includes('invalid_token'))});
test('OAuth fails closed when disabled, incomplete or mismatched; Auth verification required',async()=>{
 let calls=0;
 const fetcher=async(url,options)=>{calls++;assert.equal(url,ISSUER+'/user');assert.equal(options.redirect,'error');return {ok:true,json:async()=>({id:'render-user'})}};
 const verifier=createOAuthVerifier({env,clock,fetcher});
 for(const patch of [{aud:'authenticated'},{aud:'https://brokerflow-ai.vercel.app/mcp'},{iss:'https://evil.example'},{client_id:'brokerflow-client'},{sub:'stranger'},{exp:1},{nbf:2000000001},{role:'anon'}])assert.equal(await verifier(jwt({...claims,...patch})),null);
 assert.equal(calls,0);assert.equal(await createOAuthVerifier({env:{},clock,fetcher})(jwt(claims)),null);assert.equal(await createOAuthVerifier({env:{...env,CAPITAL_SIGNAL_SUPABASE_PUBLISHABLE_KEY:'sb_secret_test'},clock,fetcher})(jwt(claims)),null);assert.equal(calls,0);
 assert.equal(await createOAuthVerifier({env,clock,fetcher:async()=>({ok:false})})(jwt(claims)),null);
 assert.equal(await createOAuthVerifier({env,clock,fetcher:async()=>({ok:true,json:async()=>({id:'different-user'})})})(jwt(claims)),null);
 assert.deepEqual(await verifier(jwt(claims)),{kind:'oauth',permissions:['campaign:plan','campaign:render']});assert.equal(calls,1);
 const plan=await createOAuthVerifier({env,clock,fetcher:async()=>({ok:true,json:async()=>({id:'plan-user'})})})(jwt({...claims,sub:'plan-user'}));assert.deepEqual(plan.permissions,['campaign:plan'])
});
function response(){return {code:200,headers:{},setHeader(k,v){this.headers[k]=v},status(n){this.code=n;return this},json(v){this.body=v;return this},end(){return this}}}
test('MCP OAuth and API key paths enforce local tool grants',async()=>{
 let calls=0;
 const h=createMcpHandler({key:()=> 'internal-key',verifyOAuth:async t=>t==='plan-token'?{kind:'oauth',permissions:['campaign:plan']}:t==='render-token'?{kind:'oauth',permissions:['campaign:plan','campaign:render']}:null,call:async()=>{calls++;return {content:[{type:'text',text:'ok'}]}}});
 const request=async(token,method,params)=>{const r=response();await h({method:'POST',headers:{...(token?{authorization:'Bearer '+token}:{}),'content-type':'application/json',accept:'application/json, text/event-stream'},body:{jsonrpc:'2.0',id:1,method,params}},r);return r};
 const unauthorized=await request(null,'tools/list');assert.equal(unauthorized.code,401);assert.match(unauthorized.headers['WWW-Authenticate'],/resource_metadata=/);
 const denied=await request('invalid','tools/list');assert.equal(denied.code,401);
 const list=await request('plan-token','tools/list');assert.equal(list.code,200);assert.equal(list.body.result.tools.length,3);assert.ok(list.body.result.tools.every(t=>t._meta.securitySchemes[0].type==='oauth2'));
 const reject=await request('plan-token','tools/call',{name:'render_campaign_pack',arguments:{confirmed:true}});assert.equal(reject.body.result.isError,true);assert.equal(calls,0);
 await request('plan-token','tools/call',{name:'compile_campaign',arguments:{}});await request('render-token','tools/call',{name:'render_campaign_image',arguments:{}});await request('internal-key','tools/call',{name:'render_campaign_pack',arguments:{}});assert.equal(calls,3);
});
