import {prepare} from '../integrations/conversation.mjs';
import {authorized,validate,renderRequest,archive} from '../server/render.mjs';
const MAX_ZIP=2800000;
export function createAction({render=renderRequest,pack=archive,key=()=>process.env.CAPITAL_SIGNAL_API_KEY}={}){
 let active=false;
 return async(req,res)=>{
  res.setHeader('Cache-Control','no-store');
  if(req.method!=='POST'){res.setHeader('Allow','POST');return res.status(405).json({error:'POST required'})}
  const secret=key();if(!secret)return res.status(503).json({error:'Rendering API not configured'});
  if(!authorized(req.headers.authorization,secret))return res.status(401).json({error:'Unauthorized'});
  if(!String(req.headers['content-type']||'').startsWith('application/json'))return res.status(415).json({error:'JSON required'});
  let j,request;
  try{
   const raw=typeof req.body==='string'?req.body:JSON.stringify(req.body);
   if(!raw||Buffer.byteLength(raw)>16000)return res.status(413).json({error:'Content payload too large'});
   j=JSON.parse(raw);
   if(!j||Array.isArray(j)||Object.keys(j).some(k=>!['mode','content','channel','confirmed'].includes(k)))throw Error('Invalid action fields');
   request=validate(prepare(j.mode,j.content,j.channel,j.confirmed),j.mode==='single');
  }catch(e){return res.status(e.status||400).json({error:e.message})}
  if(j.mode==='plan')return res.status(200).json({status:'planned',request});
  if(active)return res.status(429).json({error:'Renderer busy; retry later'});active=true;
  try{
   const files=await render(request),zip=pack(request,files);
   if(zip.length>MAX_ZIP)return res.status(413).json({error:'Action ZIP too large; choose JPEG or a single channel'});
   return res.status(200).json({status:'rendered',outputs:files.map(({data,...f})=>f),openaiFileResponse:[{name:'capital-signal-campaign.zip',mime_type:'application/zip',content:zip.toString('base64')}]});
  }catch(e){console.error('Capital Signal action render failed:',e.name||'Error');return res.status(500).json({error:'Rendering failed; use the existing API client for diagnosis'})}finally{active=false}
 };
}
export default createAction();
