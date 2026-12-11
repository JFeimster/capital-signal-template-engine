import test from 'node:test';
import assert from 'node:assert/strict';
import {createServer} from 'node:http';
import {createHash} from 'node:crypto';
import {createMcpHandler,createToolRunner} from '../server/mcp.mjs';
import {verifyArchive} from '../integrations/client.mjs';
const content={type:'community',title:'Remote MCP smoke test',url:'https://www.distilledfunding.com/',format:'jpeg'};
const headers={authorization:'Bearer test-key','content-type':'application/json',accept:'application/json, text/event-stream'};
const msg=(method,params={},id=1)=>({jsonrpc:'2.0',id,method,params});
function response(){return {code:200,headers:{},setHeader(k,v){this.headers[k]=v},status(n){this.code=n;return this},json(v){this.body=v;return this},end(){return this}}}
const req=(body,extra={})=>({method:'POST',headers,body,...extra});
test('MCP HTTP guards, discovery, and confirmation',async()=>{
 const h=createMcpHandler({key:()=> 'test-key',call:createToolRunner({render:()=>{throw Error('Unexpected rendering')}})});
 for(const [over,status] of [[{headers:{...headers,authorization:'Bearer wrong'}},401],[{headers:{...headers,origin:'https://evil.example'}},403],[{method:'GET'},405],[{headers:{...headers,'content-type':'text/plain'}},415],[{headers:{...headers,accept:'text/html'}},406],[{headers:{...headers,'mcp-protocol-version':'invalid'}},400]]){const r=response();await h(req(msg('ping'),over),r);assert.equal(r.code,status)}
 const noKey=response();await createMcpHandler({key:()=>undefined})(req(msg('ping')),noKey);assert.equal(noKey.code,503);
 const big=response();await h(req('x'.repeat(16001)),big);assert.equal(big.code,413);
 const init=response();await h(req(msg('initialize',{protocolVersion:'2025-11-25'})),init);assert.equal(init.body.result.protocolVersion,'2025-11-25');
 const notice=response();await h(req({jsonrpc:'2.0',method:'notifications/initialized'}),notice);assert.equal(notice.code,202);
 const list=response();await h(req(msg('tools/list')),list);assert.equal(list.body.result.tools.length,3);
 const plan=response();await h(req(msg('tools/call',{name:'compile_campaign',arguments:{content}})),plan);assert.equal(plan.body.result.structuredContent.request.outputs.length,3);
 const deny=response();await h(req(msg('tools/call',{name:'render_campaign_pack',arguments:{content}})),deny);assert.equal(deny.body.result.isError,true);
 const wrong=response();await h(req(msg('tools/call',{name:'render_campaign_image',arguments:{content,channel:'invalid',confirmed:true}})),wrong);assert.equal(wrong.body.result.isError,true)
});
test('real HTTP MCP returns exact image and ZIP bytes',{timeout:120000},async()=>{
 const handler=createMcpHandler({key:()=> 'test-key'});
 const server=createServer(async(req,res)=>{let raw='';for await(const chunk of req)raw+=chunk;req.body=raw;res.status=function(n){this.statusCode=n;return this};res.json=function(v){this.setHeader('Content-Type','application/json');this.end(JSON.stringify(v));return this};try{await handler(req,res)}catch{res.statusCode=500;res.end()}});
 await new Promise(resolve=>server.listen(0,'127.0.0.1',resolve));
 try{
 const url='http://127.0.0.1:'+server.address().port;let id=0;
 async function rpc(method,params){const r=await fetch(url,{method:'POST',headers:{...headers,'mcp-protocol-version':'2025-11-25'},body:JSON.stringify(msg(method,params,++id))});assert.equal(r.status,200);const v=await r.json();assert.equal(v.id,id);assert.ok(!v.error,JSON.stringify(v.error));return v.result}
 await rpc('initialize',{protocolVersion:'2025-11-25'});assert.equal((await rpc('tools/list',{})).tools.length,3);
 const plan=(await rpc('tools/call',{name:'compile_campaign',arguments:{content}})).structuredContent.request;
 const single=await rpc('tools/call',{name:'render_campaign_image',arguments:{content:{...content,format:'png'},channel:'group',confirmed:true}});
 assert.ok(!single.isError,JSON.stringify(single.content));const b=Buffer.from(single.content.find(x=>x.type==='image').data,'base64');assert.equal(b.readUInt32BE(16),1080);assert.equal(b.readUInt32BE(20),1080);assert.equal(b.length,single.structuredContent.artifact.bytes);assert.equal(createHash('sha256').update(b).digest('hex'),single.structuredContent.artifact.sha256);
 const pack=await rpc('tools/call',{name:'render_campaign_pack',arguments:{content,confirmed:true}});assert.ok(!pack.isError,JSON.stringify(pack.content));const z=Buffer.from(pack.content.find(x=>x.type==='resource').resource.blob,'base64');assert.equal(verifyArchive(z,plan).outputs.length,3);assert.equal(createHash('sha256').update(z).digest('hex'),pack.structuredContent.artifact.sha256)
 }finally{server.closeAllConnections();await new Promise(resolve=>server.close(resolve))}
});
test('oversized binary blocked',async()=>{const call=createToolRunner({render:async()=>[{data:Buffer.alloc(2800001)}]});const r=await call('render_campaign_image',{content,channel:'group',confirmed:true});assert.equal(r.isError,true);assert.match(r.content[0].text,/budget/)});
