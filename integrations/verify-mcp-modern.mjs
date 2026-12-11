// Read-only production discovery and planning check. Never renders or writes files.
import assert from 'node:assert/strict';
const key=process.env.CAPITAL_SIGNAL_MCP_API_KEY||process.env.CAPITAL_SIGNAL_API_KEY;
if(!key){console.error('Supply existing MCP API key in the process environment');process.exit(1)}
const url='https://capital-signal-template-engine.vercel.app/api/mcp',version='2026-07-28',prefix='io.modelcontextprotocol/';
const meta={[prefix+'protocolVersion']:version,[prefix+'clientCapabilities']:{},[prefix+'clientInfo']:{name:'capital-signal-modern-verifier',version:'1.0.0'}};
let id=0;
async function rpc(method,params={},auth=true){
 const next=++id,r=await fetch(url,{method:'POST',headers:{...(auth?{Authorization:'Bearer '+key}:{}),'Content-Type':'application/json',Accept:'application/json, text/event-stream','MCP-Protocol-Version':version,'Mcp-Method':method,...(params.name?{'Mcp-Name':params.name}:{})},redirect:'error',signal:AbortSignal.timeout(15000),body:JSON.stringify({jsonrpc:'2.0',id:next,method,params:{...params,_meta:meta}})});
 if(!auth){assert.equal(r.status,401);return}
 assert.equal(r.status,200);const j=await r.json();assert.equal(j.id,next);assert.ok(!j.error);assert.equal(j.result.resultType,'complete');assert.equal(j.result._meta[prefix+'serverInfo'].name,'capital-signal-studio');return j.result;
}
try{
 await rpc('server/discover',{},false);
 const d=await rpc('server/discover');assert.ok(d.supportedVersions.includes(version));
 const l=await rpc('tools/list');assert.equal(l.tools.length,3);assert.ok(l.tools.every(t=>t.securitySchemes[0].type==='noauth'&&t._meta.securitySchemes[0].type==='noauth'));
 const p=await rpc('tools/call',{name:'compile_campaign',arguments:{content:{type:'community',title:'Secure tunnel discovery smoke test',url:'https://www.distilledfunding.com/'}}});assert.equal(p.structuredContent.request.outputs.length,3);
 console.log(JSON.stringify({status:'passed',protocol:version,tools:l.tools.map(t=>t.name),channels:p.structuredContent.request.outputs.map(o=>o.channel),renders:0},null,2));
}catch(e){console.error(e.message);process.exitCode=1}
