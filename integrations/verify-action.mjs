import {writeFile} from 'node:fs/promises';
import {randomUUID} from 'node:crypto';
import {verifyArchive} from './client.mjs';
const key=process.env.CAPITAL_SIGNAL_API_KEY;
if(!key){console.error('Set CAPITAL_SIGNAL_API_KEY in the secure process environment');process.exit(1)}
const content={type:'community',title:'Conversational production test',description:'Internal test only',url:'https://www.distilledfunding.com/',format:'jpeg'};
async function invoke(body){return fetch('https://capital-signal-template-engine.vercel.app/api/campaign-action',{method:'POST',redirect:'error',signal:AbortSignal.timeout(90000),headers:{Authorization:'Bearer '+key,'Content-Type':'application/json'},body:JSON.stringify(body)})}
try{
 const p=await invoke({mode:'plan',content});if(!p.ok)throw Error('Plan HTTP '+p.status);const plan=(await p.json()).request;
 const denied=await invoke({mode:'batch',content});if(denied.status!==400)throw Error('Missing confirmation not rejected');
 const r=await invoke({mode:'batch',content,confirmed:true});if(!r.ok)throw Error('Render HTTP '+r.status);
 const file=(await r.json()).openaiFileResponse?.[0];if(file?.mime_type!=='application/zip')throw Error('Missing ZIP');
 const data=Buffer.from(file.content,'base64');const manifest=verifyArchive(data,plan);
 const name='capital-signal-action-test-'+randomUUID()+'.zip';await writeFile(name,data,{flag:'wx'});
 console.log(JSON.stringify({status:'passed',file:name,bytes:data.length,outputs:manifest.outputs.length}))
}catch(e){console.error(e.message);process.exitCode=1}
