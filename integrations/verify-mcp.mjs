import {writeFile,mkdir} from 'node:fs/promises';
import {resolve,join} from 'node:path';
import {randomUUID,createHash} from 'node:crypto';
import {verifyArchive} from './client.mjs';
const key=process.env.CAPITAL_SIGNAL_MCP_API_KEY||process.env.CAPITAL_SIGNAL_API_KEY;
if(!key){console.error('Supply the MCP or existing API key in the process environment');process.exit(1)}
const url='https://capital-signal-template-engine.vercel.app/api/mcp',content={type:'community',title:'Private MCP production smoke test',description:'Internal test only',url:'https://www.distilledfunding.com/',format:'jpeg'};
const headers={Authorization:'Bearer '+key,'Content-Type':'application/json',Accept:'application/json, text/event-stream','MCP-Protocol-Version':'2025-11-25'};
let id=0;
async function rpc(method,params={}){const next=++id,r=await fetch(url,{method:'POST',headers,redirect:'error',signal:AbortSignal.timeout(90000),body:JSON.stringify({jsonrpc:'2.0',id:next,method,params})});if(!r.ok)throw Error('MCP HTTP '+r.status);const j=await r.json();if(j.id!==next||j.error)throw Error(j.error?.message||'Invalid RPC response');return j.result}
const call=(name,args)=>rpc('tools/call',{name,arguments:args});
function artifact(result,type){if(result.isError)throw Error(result.content?.[0]?.text||'Render failed');const item=result.content.find(x=>x.type===type),a=result.structuredContent.artifact;const data=Buffer.from(type==='image'?item.data:item.resource.blob,'base64');if(data.length!==a.bytes||createHash('sha256').update(data).digest('hex')!==a.sha256)throw Error('Artifact integrity failure');return {data,a}}
try{
 const init=await rpc('initialize',{protocolVersion:'2025-11-25',capabilities:{},clientInfo:{name:'capital-signal-verifier',version:'1.0.0'}});if(init.protocolVersion!=='2025-11-25')throw Error('Unexpected protocol');
 const notice=await fetch(url,{method:'POST',headers,redirect:'error',signal:AbortSignal.timeout(15000),body:JSON.stringify({jsonrpc:'2.0',method:'notifications/initialized'})});if(notice.status!==202)throw Error('Notification failed');
 const {tools}=await rpc('tools/list');if(tools.length!==3)throw Error('Unexpected tool catalog');
 const plan=(await call('compile_campaign',{content})).structuredContent.request;
 if(!(await call('render_campaign_pack',{content})).isError)throw Error('Unconfirmed render not rejected');
 const im=artifact(await call('render_campaign_image',{content:{...content,format:'png'},channel:'group',confirmed:true}),'image');if(im.data.subarray(0,8).toString('hex')!=='89504e470d0a1a0a'||im.data.readUInt32BE(16)!==1080||im.data.readUInt32BE(20)!==1080)throw Error('PNG validation failed');
 const zip=artifact(await call('render_campaign_pack',{content,confirmed:true}),'resource');const manifest=verifyArchive(zip.data,plan);
 const dir=resolve(process.env.CAPITAL_SIGNAL_OUTPUT_DIR||'capital-signal-exports');await mkdir(dir,{recursive:true});
 const stamp=randomUUID(),imagePath=join(dir,'mcp-test-'+stamp+'.png'),zipPath=join(dir,'mcp-test-'+stamp+'.zip');
 await writeFile(imagePath,im.data,{flag:'wx',mode:0o600});await writeFile(zipPath,zip.data,{flag:'wx',mode:0o600});
 console.log(JSON.stringify({status:'passed',tools:tools.map(t=>t.name),png:{path:imagePath,bytes:im.data.length},zip:{path:zipPath,bytes:zip.data.length,outputs:manifest.outputs.length}},null,2))
}catch(e){console.error(e.message);process.exitCode=1}
