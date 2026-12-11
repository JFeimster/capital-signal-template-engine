import {readFile,writeFile} from 'node:fs/promises';
import {buildRequest,renderProduction} from './client.mjs';
const [mode,input,output]=process.argv.slice(2);
try{
 if(mode==='--verify'){
  const req=buildRequest({type:'community',title:'Capital Signal production smoke test',description:'Internal test — not for publication',url:'https://www.distilledfunding.com/'});
  const single={...req,configuration:{...req.configuration,format:'png'},outputs:[req.outputs[0]]};
  const image=await renderProduction(single,{single:true});
  if(image.data.readUInt32BE(16)!==1080||image.data.readUInt32BE(20)!==1080)throw Error('PNG dimensions mismatch');
  const batch=await renderProduction(req);
  const dims={group:[1080,1080],feed:[1080,1350],share:[1200,628]};
  for(const m of batch.manifest.outputs)if(m.width!==dims[m.channel][0]||m.height!==dims[m.channel][1])throw Error('Unexpected output dimensions');
  console.log(JSON.stringify({status:'passed',pngBytes:image.data.length,zipBytes:batch.data.length,outputs:batch.manifest.outputs.map(({channel,width,height,bytes})=>({channel,width,height,bytes}))},null,2));
 }else if(['--request','--render'].includes(mode)&&input){
  const req=buildRequest(JSON.parse(await readFile(input,'utf8')));
  if(mode==='--request'){const json=JSON.stringify(req,null,2)+'\n';if(output)await writeFile(output,json,{flag:'wx'});else process.stdout.write(json)}
  else{if(!output)throw Error('Specify a new output ZIP filename');const result=await renderProduction(req);await writeFile(output,result.data,{flag:'wx'});console.log(JSON.stringify({output,outputs:result.manifest.outputs.length,bytes:result.data.length}))}
 }else throw Error('Usage: node integrations/campaign.mjs --request input.json [request.json] | --render input.json new.zip | --verify');
}catch(e){console.error(e.message);process.exitCode=1}
