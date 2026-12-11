import {readFile} from 'node:fs/promises';
import {resolve} from 'node:path';
import puppeteer from 'puppeteer-core';
import chromium from '@sparticuz/chromium';
import {zipSync} from 'fflate';
import {timingSafeEqual} from 'node:crypto';
const root=process.cwd();
const registry=JSON.parse(await readFile(resolve(root,'registry.json'),'utf8'));
const templates=new Set(registry.templates.map(t=>t.id)), platforms=new Map(registry.platforms.map(p=>[p.id,p]));
const assetIds=new Set(registry.assets.map(a=>a.id));
const fail=(message,status=400)=>Object.assign(new Error(message),{status});
const string=(v,n)=>typeof v==='string'&&v.length<=n;
const image=v=>string(v,1000000)&&/^data:image\/(?:png|jpeg|webp);base64,[A-Za-z0-9+/]+={0,2}$/.test(v);
export function validate(j,single=false){
 if(!j||j.schemaVersion!==1||!string(j.campaignName,220)||!Array.isArray(j.outputs)||j.outputs.length<1||j.outputs.length>(single?1:5))throw fail('Invalid request or output count');
 const c=j.configuration;if(!c||c.version!==1||!templates.has(c.template)||!string(c.headline,220)||!['png','jpeg'].includes(c.format))throw fail('Invalid configuration');
 const out={version:1,template:c.template,headline:c.headline,format:c.format};
 for(const [k,n] of Object.entries({category:70,subtitle:300,cta:70,url:1000,brandName:70}))if(c[k]!==undefined){if(!string(c[k],n))throw fail('Invalid '+k);out[k]=c[k]}
 if(out.url&&!/^https?:\/\//i.test(out.url))throw fail('Invalid destination URL');
 const enums={fit:['contain','cover'],layout:['classic','split-left','minimal','framed'],background:['grid','gradient','solid','light'],logoAlign:['left','center','right'],font:['Arial','Georgia','Verdana','Impact'],composition:['signature','legacy'],transparentLogo:['on','off'],weight:['400','700','900']};
 for(const [k,v] of Object.entries(enums))if(c[k]!==undefined){if(!v.includes(String(c[k])))throw fail('Invalid '+k);out[k]=String(c[k])}
 for(const [k,[lo,hi]] of Object.entries({scale:[75,125],position:[0,100],vertical:[0,100],zoom:[100,180],spacing:[75,175],leading:[90,150],logoSize:[60,140]}))if(c[k]!==undefined){if(!Number.isFinite(+c[k])||+c[k]<lo||+c[k]>hi)throw fail('Invalid '+k);out[k]=String(+c[k])}
 if(c.accent!==undefined){if(!/^#[a-f0-9]{6}$/i.test(c.accent))throw fail('Invalid accent');out.accent=c.accent}
 const assets=c.brandAssets??[];if(!Array.isArray(assets)||assets.length>2)throw fail('Invalid brand assets');
 out.brandAssets=assets.map(a=>{if(!a||!string(a.id,80)||!/^[\w-]+$/.test(a.id)||!['logo','image'].includes(a.role)||!image(a.data))throw fail('Invalid brand asset');return {id:a.id,role:a.role,data:a.data}});
 for(const role of ['logo','image'])if(c[role]!==undefined){const v=c[role];if(v!=='none'&&!(role==='image'&&v==='custom')&&!assetIds.has(v)&&!out.brandAssets.some(a=>'brand:'+a.id===v&&a.role===role))throw fail('Invalid '+role);out[role]=v}
 if(out.image==='custom'){if(!image(c.customImage))throw fail('Invalid custom image');out.customImage=c.customImage}
 let pixels=0;const names=new Set();const outputs=j.outputs.map(o=>{if(!o||!string(o.channel,40)||!/^[a-zA-Z0-9_-]+$/.test(o.channel)||names.has(o.channel)||!templates.has(o.template)||!platforms.has(o.platform))throw fail('Invalid or duplicate output');names.add(o.channel);const p=platforms.get(o.platform);pixels+=p.width*p.height;return {channel:o.channel,template:o.template,platform:o.platform}});
 if(pixels>10000000)throw fail('Pixel budget exceeded',413);
 return {schemaVersion:1,campaignId:string(j.campaignId,100)?j.campaignId:null,campaignName:j.campaignName,configuration:out,outputs};
}
let htmlPromise;
async function documentHTML(){if(!htmlPromise)htmlPromise=Promise.all(['index.html','registry.js','app.js'].map(f=>readFile(resolve(root,f),'utf8'))).then(([h,r,a])=>h.replace('<script src="registry.js"></script>',()=>'<script>'+r+'</script>').replace('<script src="app.js"></script>',()=>'<script>'+a+'</script>').replace('<script src="content-campaign.js"></script>','').replace('<script src="campaign.js"></script>','').replace('<link rel="stylesheet" href="style.css">',''));return htmlPromise}
export async function renderRequest(request){let browser;try{
 const local=process.env.CHROME_PATH;
 const executablePath=local||await chromium.executablePath();
 browser=await puppeteer.launch({args:local?['--no-sandbox','--disable-setuid-sandbox','--disable-dev-shm-usage']:chromium.args,executablePath,headless:local?true:'shell',timeout:20000,protocolTimeout:30000,dumpio:process.env.RENDER_DEBUG==='1'});
 const page=await browser.newPage();await page.setRequestInterception(true);page.on('request',r=>r.url().startsWith('data:')||r.url()==='about:blank'?r.continue():r.abort());
 await page.setContent(await documentHTML(),{waitUntil:'domcontentloaded',timeout:15000});
 await page.waitForFunction(()=>typeof window.CapitalSignalRender==='function',{timeout:10000});
 const files=await page.evaluate(async j=>window.CapitalSignalRender(j),request);
 return files.map(f=>({...f,data:Buffer.from(f.data,'base64')}));
 }finally{if(browser)await browser.close()}}
export function archive(request,files){const manifest={schemaVersion:1,campaignId:request.campaignId,campaignName:request.campaignName,createdAt:new Date().toISOString(),outputs:files.map(({data,...f})=>f)};const entries=Object.fromEntries(files.map(f=>[f.filename,f.data]));entries['manifest.json']=Buffer.from(JSON.stringify(manifest));entries['render-request.json']=Buffer.from(JSON.stringify(request));return Buffer.from(zipSync(entries))}
export function authorized(header,key){if(!key||typeof header!=='string')return false;const a=Buffer.from(header),b=Buffer.from('Bearer '+key);return a.length===b.length&&timingSafeEqual(a,b)}
let active=0;
export function handler(single){return async(req,res)=>{res.setHeader('Cache-Control','no-store');if(req.method!=='POST'){res.setHeader('Allow','POST');return res.status(405).json({error:'POST required'})}const key=process.env.CAPITAL_SIGNAL_API_KEY;if(!key)return res.status(503).json({error:'Rendering API not configured'});if(!authorized(req.headers.authorization,key))return res.status(401).json({error:'Unauthorized'});if(active>=1)return res.status(429).json({error:'Renderer busy; retry later'});active++;try{if(!String(req.headers['content-type']||'').startsWith('application/json'))throw fail('JSON required',415);const raw=typeof req.body==='string'?req.body:JSON.stringify(req.body);if(!raw||Buffer.byteLength(raw)>2000000)throw fail('Request too large',413);let j;try{j=JSON.parse(raw)}catch{throw fail('Invalid JSON')}const request=validate(j,single),files=await renderRequest(request),data=single?files[0].data:archive(request,files);if(data.length>4000000)throw fail('Export exceeds response budget; use smaller packs or JPEG',413);res.setHeader('Content-Type',single?(files[0].format==='jpeg'?'image/jpeg':'image/png'):'application/zip');res.setHeader('Content-Disposition','attachment; filename="'+(single?files[0].filename:'capital-signal-pack.zip')+'"');return res.status(200).send(data)}catch(e){if(!e.status)console.error('Capital Signal render failed:',e.name||'Error');return res.status(e.status||500).json({error:e.status?e.message:'Rendering failed'})}finally{active--}}}
