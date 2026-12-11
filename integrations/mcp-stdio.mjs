import {mkdir,writeFile} from 'node:fs/promises';
import {resolve,join} from 'node:path';
import {randomUUID} from 'node:crypto';
import {createInterface} from 'node:readline';
import {pathToFileURL} from 'node:url';
import {contentSchema,channelSchema,prepare} from './conversation.mjs';
import {renderProduction} from './client.mjs';
const names=['compile_campaign','render_campaign_image','render_campaign_pack'];
export const tools=names.map((name,i)=>({
 name,description:i===0?'Compile approved content into a render plan; no network request or files.':i===1?'Render a confirmed single campaign channel to a local image file.':'Render a confirmed campaign to a local ZIP file with manifest.',
 inputSchema:{type:'object',additionalProperties:false,required:i===0?['content']:i===1?['content','channel','confirmed']:['content','confirmed'],properties:{content:contentSchema,...(i===1?{channel:channelSchema}:{}),...(i?{confirmed:{type:'boolean',description:'True only after the user explicitly authorizes rendering.'}}:{})}},
 annotations:{readOnlyHint:i===0,destructiveHint:false,idempotentHint:i===0,openWorldHint:i!==0}
}));
export function createTools({render=renderProduction,outputDirectory=process.env.CAPITAL_SIGNAL_OUTPUT_DIR||resolve('capital-signal-exports')}={}){
 const root=resolve(outputDirectory);let busy=false;
 return async(name,args)=>{
  try{
   const i=names.indexOf(name);if(i<0)throw Error('Unknown tool');
   if(!args||Array.isArray(args)||typeof args!=='object'||Object.keys(args).some(k=>!Object.hasOwn(tools[i].inputSchema.properties,k)))throw Error('Invalid tool arguments');
   const request=prepare(['plan','single','batch'][i],args.content,args.channel,args.confirmed);
   if(i===0)return result({status:'planned',request});
   if(busy)throw Error('Renderer busy; retry later');busy=true;
   try{
    const {data,manifest}=await render(request,{single:i===1});
    const ext=i===2?'zip':request.configuration.format==='png'?'png':'jpg';
    await mkdir(root,{recursive:true});
    const path=join(root,'capital-signal-'+randomUUID()+'.'+ext);
    await writeFile(path,data,{flag:'wx',mode:0o600});
    return result({status:'rendered',artifact:{path,bytes:data.length,mimeType:i===2?'application/zip':ext==='png'?'image/png':'image/jpeg'},outputs:manifest?.outputs??request.outputs});
   }finally{busy=false}
  }catch(e){return {isError:true,content:[{type:'text',text:e.message||'Campaign operation failed'}]}}
 }
}
function result(value){return {structuredContent:value,content:[{type:'text',text:JSON.stringify(value)}]}}
export function createRpc(call=createTools()){
 let initialized=false;
 return async msg=>{
  const id=msg?.id,reply=(result)=>({jsonrpc:'2.0',id,result}),error=(code,message)=>({jsonrpc:'2.0',id:id??null,error:{code,message}});
  if(!msg||msg.jsonrpc!=='2.0'||typeof msg.method!=='string'||Array.isArray(msg))return error(-32600,'Invalid request');
  if(id===undefined)return undefined;
  if(msg.method==='initialize'){const versions=['2025-11-25','2025-06-18','2025-03-26','2024-11-05'];initialized=true;return reply({protocolVersion:versions.includes(msg.params?.protocolVersion)?msg.params.protocolVersion:versions[0],capabilities:{tools:{}},serverInfo:{name:'capital-signal-studio',version:'1.0.0'}})}
  if(msg.method==='ping')return reply({});
  if(!initialized)return error(-32002,'Initialize first');
  if(msg.method==='tools/list')return reply({tools});
  if(msg.method==='tools/call')return reply(await call(msg.params?.name,msg.params?.arguments));
  return error(-32601,'Method not found');
 }
}
if(process.argv[1]&&import.meta.url===pathToFileURL(resolve(process.argv[1])).href){
 const rpc=createRpc();const lines=createInterface({input:process.stdin,crlfDelay:Infinity});
 for await(const line of lines){let answer;try{answer=await rpc(JSON.parse(line))}catch{answer={jsonrpc:'2.0',id:null,error:{code:-32700,message:'Invalid JSON'}}}if(answer)process.stdout.write(JSON.stringify(answer)+'\n')}
}
