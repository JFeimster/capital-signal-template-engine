// Capital Signal resource-server authentication. Never reads BrokerFlow data.
export const RESOURCE='https://capital-signal-template-engine.vercel.app/api/mcp';
export const ISSUER='https://loaowmappekunngjknnx.supabase.co/auth/v1';
export const METADATA='https://capital-signal-template-engine.vercel.app/.well-known/oauth-protected-resource/api/mcp';
const list=v=>typeof v==='string'?v.split(',').map(s=>s.trim()).filter(Boolean):[];
export function oauthConfig(env=process.env){
 const key=env.CAPITAL_SIGNAL_SUPABASE_PUBLISHABLE_KEY;
 const clients=list(env.CAPITAL_SIGNAL_OAUTH_CLIENT_IDS),plan=list(env.CAPITAL_SIGNAL_OAUTH_PLAN_SUBJECTS),render=list(env.CAPITAL_SIGNAL_OAUTH_RENDER_SUBJECTS);
 return {key,clients,plan,render,enabled:env.CAPITAL_SIGNAL_OAUTH_ENABLED==='true'&&typeof key==='string'&&key.startsWith('sb_publishable_')&&clients.length>0&&plan.length+render.length>0};
}
export function resourceMetadata(){
 return {resource:RESOURCE,authorization_servers:[ISSUER],scopes_supported:['openid'],bearer_methods_supported:['header'],resource_name:'Capital Signal Studio',resource_documentation:'https://github.com/JFeimster/capital-signal-template-engine/blob/main/integrations/OAUTH.md'};
}
export function challenge(invalid=false){return 'Bearer resource_metadata="'+METADATA+'", scope="openid"'+(invalid?', error="invalid_token"':'')}
function decode(token){
 try{
  if(typeof token!=='string'||token.length>12000||!/^[-\w]+\.[-\w]+\.[-\w]+$/.test(token))return null;
  const c=JSON.parse(Buffer.from(token.split('.')[1],'base64url').toString('utf8'));return c&&typeof c==='object'&&!Array.isArray(c)?c:null;
 }catch{return null}
}
// Pre-filter untrusted claims only. Successful authorization ALWAYS requires Auth getUser verification.
export function validateClaims(c,config,now=Date.now()){
 return !!c&&c.iss===ISSUER&&c.aud===RESOURCE&&c.role==='authenticated'&&typeof c.sub==='string'&&config.clients.includes(c.client_id)&&Number.isFinite(c.exp)&&c.exp>now/1000&&(!Object.hasOwn(c,'nbf')||(Number.isFinite(c.nbf)&&c.nbf<=now/1000))&&(config.plan.includes(c.sub)||config.render.includes(c.sub));
}
export function createOAuthVerifier({env=process.env,fetcher=fetch,clock=Date.now}={}){
 return async token=>{
  const config=oauthConfig(env);
  if(!config.enabled)return null;
  const claims=decode(token);
  if(!validateClaims(claims,config,clock()))return null;
  try{
   const response=await fetcher(ISSUER+'/user',{method:'GET',headers:{apikey:config.key,Authorization:'Bearer '+token,Accept:'application/json'},redirect:'error',signal:AbortSignal.timeout(5000),cache:'no-store'});
   if(!response.ok)return null;
   const user=await response.json();
   if(user?.id!==claims.sub||!validateClaims(claims,config,clock()))return null;
   const render=config.render.includes(user.id);
   return {kind:'oauth',permissions:render?['campaign:plan','campaign:render']:['campaign:plan']};
  }catch{return null}
 };
}
export function canCall(context,name){
 return !!context?.permissions?.includes(name==='compile_campaign'?'campaign:plan':'campaign:render');
}
