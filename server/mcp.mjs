import {randomUUID,createHash} from 'node:crypto';
import {contentSchema,channelSchema,prepare} from '../integrations/conversation.mjs';
import {validate,renderRequest,archive,authorized} from './render.mjs';
import {createOAuthVerifier,challenge,canCall,oauthConfig} from './mcp-oauth.mjs';
const versions=['2025-11-25','2025-06-18','2025-03-26'];
const modernVersion='2026-07-28',supported=[modernVersion,...versions];
const prefix='io.modelcontextprotocol/';
const serverInfo={name:'capital-signal-studio',version:'1.1.0'};
const object=v=>v!==null&&typeof v==='object'&&!Array.isArray(v);
// Host authentication metadata describes the already authenticated caller, never an auth bypass.
function catalog(context){
 const securitySchemes=context.kind==='api_key'?[{type:'noauth'}]:[{type:'oauth2',scopes:['openid']}];
 return tools.map(t=>({...t,securitySchemes,_meta:{...t._meta,securitySchemes}}));
}
function decodeName(value){
 if(typeof value!=='string'||/[^\x20-\x7e\t]/.test(value))return undefined;
 if(!value.startsWith('=?base64?')||!value.endsWith('?='))return value;
 const b=value.slice(9,-2);if(!/^(?:[A-Za-z0-9+/]{4})*(?:[A-Za-z0-9+/]{2}==|[A-Za-z0-9+/]{3}=)?$/.test(b))return undefined;
 try{return new TextDecoder('utf-8',{fatal:true}).decode(Buffer.from(b,'base64'))}catch{return undefined}
}
const origins=new Set(['https://chatgpt.com','https://chat.openai.com','https://capital-signal-template-engine.vercel.app']);
const names=['compile_campaign','render_campaign_image','render_campaign_pack'];
export const tools=names.map((name,i)=>({
 name,title:['Plan a campaign','Render one campaign image','Render a campaign ZIP'][i],
 description:['Compile approved content without rendering.','Render an explicitly authorized channel; returns actual image bytes.','Render an explicitly authorized pack; returns actual ZIP bytes as an embedded MCP binary resource. Client download support varies.'][i],
 inputSchema:{type:'object',additionalProperties:false,required:i===0?['content']:i===1?['content','channel','confirmed']:['content','confirmed'],properties:{content:contentSchema,...(i===1?{channel:channelSchema}:{}),...(i?{confirmed:{type:'boolean',description:'True only after explicit authorization to render.'}}:{})}},
 outputSchema:i===0?{type:'object',required:['status','request'],properties:{status:{type:'string',const:'planned'},request:{type:'object'}}}:{type:'object',required:['status','artifact','outputs'],properties:{status:{type:'string',const:'rendered'},artifact:{type:'object',required:['name','mimeType','bytes','sha256'],properties:{name:{type:'string'},mimeType:{type:'string'},bytes:{type:'integer'},sha256:{type:'string'}}},outputs:{type:'array',items:{type:'object'}}}},
 securitySchemes:[{type:'oauth2',scopes:['openid']}],
 _meta:{securitySchemes:[{type:'oauth2',scopes:['openid']}]},
 annotations:{readOnlyHint:i===0,destructiveHint:false,idempotentHint:i===0,openWorldHint:false}
}));
const toolError=text=>({isError:true,content:[{type:'text',text}]});
const output=(value,extra=[])=>({structuredContent:value,content:[{type:'text',text:JSON.stringify(value)},...extra]});
export function createToolRunner({render=renderRequest,pack=archive}={}){
 let busy=false;
 return async(name,args)=>{
  const i=names.indexOf(name);if(i<0)return toolError('Unknown tool');
  let request;
  try{
   if(!args||typeof args!=='object'||Array.isArray(args)||Object.keys(args).some(k=>!Object.hasOwn(tools[i].inputSchema.properties,k)))throw Error('Invalid tool arguments');
   request=validate(prepare(['plan','single','batch'][i],args.content,args.channel,args.confirmed),i===1);
  }catch(e){return toolError(e.message)}
  if(i===0)return output({status:'planned',request});
  if(busy)return toolError('Renderer busy; retry only after user approval');busy=true;
  try{
   const files=await render(request);if(!Array.isArray(files)||files.length!==request.outputs.length)throw Error('Unexpected output count');
   const single=i===1,fmt=request.configuration.format,data=single?files[0].data:pack(request,files);
   if(!Buffer.isBuffer(data)||!data.length)throw Error('Invalid export');
   if(data.length>2800000)return toolError('Artifact exceeds MCP response budget; choose JPEG or a single output');
   const mimeType=single?(fmt==='png'?'image/png':'image/jpeg'):'application/zip';
   const name=single?'capital-signal-'+request.outputs[0].channel+(fmt==='png'?'.png':'.jpg'):'capital-signal-campaign.zip';
   const artifact={name,mimeType,bytes:data.length,sha256:createHash('sha256').update(data).digest('hex')};
   const binary=single?{type:'image',mimeType,data:data.toString('base64')}:{type:'resource',resource:{uri:'urn:uuid:'+randomUUID(),mimeType,blob:data.toString('base64')}};
   const result=output({status:'rendered',artifact,outputs:files.map(({data,...f})=>f)},[binary]);
   if(Buffer.byteLength(JSON.stringify(result))>3950000)return toolError('Artifact exceeds MCP response budget; choose a smaller output');
   return result;
  }catch(e){console.error('Capital Signal MCP render failed:',e.name||'Error');return toolError('Rendering failed; inspect API or Vercel logs before retrying')}finally{busy=false}
 }
}
export function createMcpHandler({call=createToolRunner(),key=()=>process.env.CAPITAL_SIGNAL_MCP_API_KEY||process.env.CAPITAL_SIGNAL_API_KEY,verifyOAuth=createOAuthVerifier()}={}){
 return async(req,res)=>{
  res.setHeader('Cache-Control','no-store');res.setHeader('X-Content-Type-Options','nosniff');
  const fail=(code,message)=>res.status(code).json({jsonrpc:'2.0',id:null,error:{code:-32000,message}});
  if(req.headers.origin!==undefined&&!origins.has(req.headers.origin))return fail(403,'Origin not allowed');
  const secret=key(),token=/^Bearer\s+([^\s]+)$/i.exec(req.headers.authorization||'')?.[1];
  let context=null;
  if(secret&&authorized(req.headers.authorization,secret))context={kind:'api_key',permissions:['campaign:plan','campaign:render']};
  else if(token)context=await verifyOAuth(token);
  if(!context){res.setHeader('WWW-Authenticate',challenge(!!token));if(!secret&&!oauthConfig().enabled)return fail(503,'MCP authentication not configured');return fail(401,'Unauthorized')}
  if(req.method!=='POST'){res.setHeader('Allow','POST');return fail(405,'Stateless JSON response transport; use POST')}
  if(!String(req.headers['content-type']||'').toLowerCase().startsWith('application/json'))return fail(415,'JSON required');
  const accept=String(req.headers.accept||'').toLowerCase();
  if(!accept.includes('application/json')||!accept.includes('text/event-stream'))return fail(406,'Accept application/json and text/event-stream');
  const version=req.headers['mcp-protocol-version'];
  let msg;try{const raw=typeof req.body==='string'?req.body:JSON.stringify(req.body);if(!raw)return fail(400,'JSON-RPC message required');if(Buffer.byteLength(raw)>16000)return fail(413,'MCP request too large');msg=JSON.parse(raw)}catch{return res.status(400).json({jsonrpc:'2.0',id:null,error:{code:-32700,message:'Invalid JSON'}})}
  const validId=msg&&(typeof msg.id==='string'||Number.isInteger(msg.id));
  const invalid=()=>res.status(400).json({jsonrpc:'2.0',id:validId?msg.id:null,error:{code:-32600,message:'Invalid JSON-RPC request'}});
  if(!msg||typeof msg!=='object'||Array.isArray(msg)||msg.jsonrpc!=='2.0')return invalid();
  const meta=msg.params?._meta,bodyVersion=meta?.[prefix+'protocolVersion'];
  const modern=msg.method==='server/discover'||version===modernVersion||bodyVersion!==undefined;
  const protocolError=(code,message,data)=>res.status(400).json({jsonrpc:'2.0',...(validId?{id:msg.id}:{}),error:{code,message,...(data?{data}:{})}});
  if(modern){
   if(!validId||typeof msg.method!=='string')return invalid();
   if(!object(meta)||typeof bodyVersion!=='string'||!object(meta[prefix+'clientCapabilities']))return protocolError(-32602,'Missing or invalid modern MCP request metadata');
   const info=meta[prefix+'clientInfo'];if(info!==undefined&&(!object(info)||typeof info.name!=='string'||typeof info.version!=='string'))return protocolError(-32602,'Invalid clientInfo');
   if(version!==bodyVersion||req.headers['mcp-method']!==msg.method)return protocolError(-32020,'Required MCP headers missing or inconsistent');
   if(['tools/call','resources/read','prompts/get'].includes(msg.method)){
    const name=msg.method==='resources/read'?msg.params?.uri:msg.params?.name;
    if(typeof name!=='string'||decodeName(req.headers['mcp-name'])!==name)return protocolError(-32020,'Mcp-Name header missing or inconsistent');
   }
   if(bodyVersion!==modernVersion)return protocolError(-32022,'Unsupported protocol version',{supported,requested:bodyVersion});
  }else if(version!==undefined&&!versions.includes(version))return fail(400,'Unsupported MCP protocol version');
  if(typeof msg.method!=='string'){if(validId&&(Object.hasOwn(msg,'result')!==Object.hasOwn(msg,'error')))return res.status(202).end();return invalid()}
  if(!Object.hasOwn(msg,'id'))return msg.method.startsWith('notifications/')?res.status(202).end():invalid();
  if(!validId)return invalid();
  const reply=result=>res.status(200).json({jsonrpc:'2.0',id:msg.id,result:modern?{...result,resultType:'complete',_meta:{...result._meta,[prefix+'serverInfo']:serverInfo}}:result});
  const rpcError=(code,message)=>res.status(modern?(code===-32601?404:400):200).json({jsonrpc:'2.0',id:msg.id,error:{code,message}});
  if(msg.method==='server/discover')return reply({supportedVersions:supported,capabilities:{tools:{}},instructions:'Plan approved content before rendering. Rendering requires explicit authorization.'});
  if(msg.method==='initialize'){if(modern)return rpcError(-32601,'Modern MCP uses server/discover');if(typeof msg.params?.protocolVersion!=='string')return rpcError(-32602,'Protocol version required');return reply({protocolVersion:versions.includes(msg.params.protocolVersion)?msg.params.protocolVersion:versions[0],capabilities:{tools:{}},serverInfo:{name:'capital-signal-studio',version:'1.0.0'}})}
  if(msg.method==='ping')return reply({});
  if(msg.method==='tools/list')return reply({tools:catalog(context)});
  if(msg.method==='tools/call'){if(!names.includes(msg.params?.name))return rpcError(-32602,'Unknown tool');if(!canCall(context,msg.params.name))return reply(toolError('Forbidden: campaign rendering permission required'));return reply(await call(msg.params.name,msg.params.arguments))}
  return rpcError(-32601,'Method not found')
 }
}
