import test from 'node:test';
import assert from 'node:assert/strict';
import {mkdtemp,readFile,rm} from 'node:fs/promises';
import {tmpdir} from 'node:os';
import {join} from 'node:path';
import {spawn} from 'node:child_process';
import {createInterface} from 'node:readline';
import {createAction} from '../api/campaign-action.js';
import {createTools} from '../integrations/mcp-stdio.mjs';
import {validate,renderRequest,archive} from '../server/render.mjs';
import {verifyArchive} from '../integrations/client.mjs';
const content={type:'community',title:'Verified test campaign',url:'https://www.distilledfunding.com/',format:'jpeg'};
function response(){return {code:200,headers:{},setHeader(k,v){this.headers[k]=v},status(n){this.code=n;return this},json(v){this.body=v;return this}}}
const req=(body,auth='Bearer test-key')=>({method:'POST',headers:{authorization:auth,'content-type':'application/json'},body});
test('action auth, validation, confirmation and size guards',async()=>{
 const handler=createAction({key:()=> 'test-key',render:()=>{throw Error('Unexpected render')}});
 for(const [input,auth,code] of [[{mode:'plan',content},'wrong',401],[{mode:'batch',content},undefined,400],[{mode:'single',content,channel:'invalid',confirmed:true},undefined,400],[{mode:'plan',content:{...content,url:'https://user:pass@example.com'}},undefined,400],[{mode:'plan',content:{...content,description:'x'.repeat(16000)}},undefined,413]]){const r=response();await handler(req(input,auth),r);assert.equal(r.code,code)}
 const r=response();await handler(req({mode:'plan',content}),r);assert.equal(r.body.status,'planned');assert.equal(r.body.request.outputs.length,3)
});
test('real Action ZIP and MCP local artifact',async()=>{
 const handler=createAction({key:()=> 'test-key'});const r=response();await handler(req({mode:'batch',content,confirmed:true}),r);assert.equal(r.code,200);const file=r.body.openaiFileResponse[0];assert.equal(file.mime_type,'application/zip');const data=Buffer.from(file.content,'base64');assert.equal(data.subarray(0,2).toString(),'PK');const plan=response();await handler(req({mode:'plan',content}),plan);assert.equal(verifyArchive(data,plan.body.request).outputs.length,3);
 const dir=await mkdtemp(join(tmpdir(),'cs-mcp-'));try{
  const call=createTools({outputDirectory:dir,render:async(request,{single})=>{const normalized=validate(request,single);const files=await renderRequest(normalized);return {data:single?files[0].data:archive(normalized,files)}}});
  assert.equal((await call('render_campaign_pack',{content})).isError,true);
  const a=await call('render_campaign_image',{content,channel:'group',confirmed:true});assert.equal(a.structuredContent.status,'rendered');const b=await readFile(a.structuredContent.artifact.path);assert.equal(b.subarray(0,2).toString('hex'),'ffd8');
  const c=await call('render_campaign_pack',{content,confirmed:true});assert.equal(verifyArchive(await readFile(c.structuredContent.artifact.path),plan.body.request).outputs.length,3)
 }finally{await rm(dir,{recursive:true,force:true})}
});
test('action oversized archive rejected',async()=>{const h=createAction({key:()=> 'test-key',render:async()=>[],pack:()=>Buffer.alloc(2800001)});const r=response();await h(req({mode:'batch',content,confirmed:true}),r);assert.equal(r.code,413)});
test('MCP stdio handshake, discovery, planning and missing confirmation',{timeout:15000},async()=>{
 const p=spawn(process.execPath,['integrations/mcp-stdio.mjs'],{stdio:['pipe','pipe','pipe']});const lines=createInterface({input:p.stdout})[Symbol.asyncIterator]();let id=0;
 const send=async(method,params)=>{p.stdin.write(JSON.stringify({jsonrpc:'2.0',id:++id,method,params})+'\n');const x=JSON.parse((await lines.next()).value);assert.equal(x.id,id);return x.result};
 try{const init=await send('initialize',{protocolVersion:'2025-11-25'});assert.equal(init.protocolVersion,'2025-11-25');p.stdin.write('{"jsonrpc":"2.0","method":"notifications/initialized"}\n');assert.equal((await send('tools/list',{})).tools.length,3);assert.equal((await send('tools/call',{name:'compile_campaign',arguments:{content}})).structuredContent.request.outputs.length,3);assert.equal((await send('tools/call',{name:'render_campaign_pack',arguments:{content}})).isError,true)}finally{p.stdin.end();p.kill()}
});
