import {readFile,writeFile} from 'node:fs/promises';
import {prepareCampaign,prepareResourceHandoff} from './ecosystem.mjs';
const [mode,input,output]=process.argv.slice(2);
try{
 if(!['--prepare','--handoff'].includes(mode)||!input)throw Error('Usage: node integrations/ecosystem-cli.mjs --prepare|--handoff input.json [output.json]');
 const value=JSON.parse(await readFile(input,'utf8'));
 const result=mode==='--prepare'?prepareCampaign(value):prepareResourceHandoff(value);
 const json=JSON.stringify(result,null,2)+'\n';
 if(output)await writeFile(output,json,{flag:'wx'});else process.stdout.write(json);
}catch(e){console.error(e.message);process.exitCode=1}
