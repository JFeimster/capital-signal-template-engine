import test from 'node:test';
import assert from 'node:assert/strict';
import {createMcpHandler,createToolRunner} from '../server/mcp.mjs';
const version='2026-07-28',prefix='io.modelcontextprotocol/';
const content={type:'community',title:'Modern MCP test',url:'https://www.distilledfunding.com/',format:'jpeg'};
const meta={[prefix+'protocolVersion']:version,[prefix+'clientCapabilities']:{},[prefix+'clientInfo']:{name:'test-client',version:'1.0'}};
const headers={authorization:'Bearer test-key','content-type':'application/json',accept:'application/json, text/event-stream','mcp-protocol-version':version};
function response(){return {code:200,headers:{},setHeader(k,v){this.headers[k]=v},status(n){this.code=n;return this},json(v){this.body=v;return this},end(){return this}}}
function request(method,params={},over={}){
 return {method:'POST',headers:{...headers,'mcp-method':method,...(params.name?{'mcp-name':params.name}:{}),...over.headers},body:{jsonrpc:'2.0',id:'openai-mcp-discover',method,params:{_meta:meta,...params}},...('body' in over?{body:over.body}:{})}
}
async function run(h,req){const res=response();await h(req,res);return res}
const h=createMcpHandler({key:()=> 'test-key',verifyOAuth:async t=>t==='plan-token'?{kind:'oauth',permissions:['campaign:plan']}:null,call:createToolRunner({render:async()=>{throw Error('Unexpected rendering')}})});
test('modern discovery and tools/list carry complete result, identity and context-specific security',async()=>{
 const d=await run(h,request('server/discover'));assert.equal(d.code,200);assert.equal(d.body.id,'openai-mcp-discover');assert.equal(d.body.result.resultType,'complete');assert.deepEqual(d.body.result.supportedVersions,[version,'2025-11-25','2025-06-18','2025-03-26']);assert.deepEqual(d.body.result.capabilities,{tools:{}});assert.equal(d.body.result._meta[prefix+'serverInfo'].name,'capital-signal-studio');
 const l=await run(h,request('tools/list'));assert.equal(l.code,200);assert.equal(l.body.result.resultType,'complete');assert.equal(l.body.result.tools.length,3);assert.ok(l.body.result.tools.every(t=>t.securitySchemes[0].type==='noauth'&&t._meta.securitySchemes[0].type==='noauth'));assert.equal(l.headers['Cache-Control'],'no-store');
 const o=await run(h,request('tools/list',{}, {headers:{authorization:'Bearer plan-token'}}));assert.ok(o.body.result.tools.every(t=>t.securitySchemes[0].type==='oauth2'&&t._meta.securitySchemes[0].type==='oauth2'));
});
test('modern transport rejects malformed metadata, versions and header mismatches',async()=>{
 for(const [req,code] of [[request('server/discover',{_meta:{}}),-32602],[request('server/discover',{_meta:{...meta,[prefix+'clientCapabilities']:[]}}),-32602],[request('server/discover',{}, {headers:{'mcp-protocol-version':'2025-11-25'}}),-32020],[request('server/discover',{}, {headers:{'mcp-method':'ping'}}),-32020],[request('tools/call',{name:'compile_campaign',arguments:{content}},{headers:{'mcp-name':'render_campaign_pack'}}),-32020],[request('server/discover',{_meta:{...meta,[prefix+'protocolVersion']:'2099-01-01'}},{headers:{'mcp-protocol-version':'2099-01-01'}}),-32022]]){
  const r=await run(h,req);assert.equal(r.code,400);assert.equal(r.body.error.code,code);assert.equal(r.body.id,'openai-mcp-discover');
 }
 const unknown=await run(h,request('unsupported/method'));assert.equal(unknown.code,404);assert.equal(unknown.body.error.code,-32601);
});
test('modern calls remain authenticated, scoped and explicitly confirmed',async()=>{
 for(const auth of [undefined,'Bearer wrong']){const r=await run(h,request('server/discover',{}, {headers:{authorization:auth}}));assert.equal(r.code,401)}
 const origin=await run(h,request('server/discover',{}, {headers:{origin:'https://evil.example'}}));assert.equal(origin.code,403);
 const plan=await run(h,request('tools/call',{name:'compile_campaign',arguments:{content}}));assert.equal(plan.code,200);assert.equal(plan.body.result.resultType,'complete');assert.equal(plan.body.result.structuredContent.request.outputs.length,3);
 const denied=await run(h,request('tools/call',{name:'render_campaign_pack',arguments:{content}}));assert.equal(denied.body.result.isError,true);
 const scoped=await run(h,request('tools/call',{name:'render_campaign_pack',arguments:{content,confirmed:true}},{headers:{authorization:'Bearer plan-token'}}));assert.equal(scoped.body.result.isError,true);assert.match(scoped.body.result.content[0].text,/Forbidden/);
});
test('legacy handshake, catalog and result envelope remain compatible',async()=>{
 const legacy=async(method,params)=>{const r=response();await h({method:'POST',headers:{...headers,'mcp-protocol-version':'2025-11-25'},body:{jsonrpc:'2.0',id:1,method,params}},r);return r};
 const init=await legacy('initialize',{protocolVersion:'2025-11-25'});assert.equal(init.body.result.protocolVersion,'2025-11-25');assert.equal(init.body.result.resultType,undefined);
 const l=await legacy('tools/list',{});assert.equal(l.body.result.tools.length,3);assert.equal(l.body.result.resultType,undefined);
});
