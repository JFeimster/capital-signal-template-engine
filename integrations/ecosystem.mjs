import '../content-campaign.js';
export const sources=Object.freeze({
 'wix-article':'article','wix-community':'community','funding-agency-blueprint':'newsletter','moonshine-capital-tv':'video','offer-registry':'offer','brokerflow-ai':'article','ai-loan-broker-stack':'article','vercel-site':'article','tally-funnel':'offer','partner-command-center':'offer'
});
function requireText(v,k){if(typeof v!=='string'||!v.trim())throw Error(k+' is required');return v.trim()}
function publicUrl(v,k){const u=new URL(requireText(v,k));if(u.protocol!=='https:'||u.username||u.password)throw Error(k+' must be an HTTPS URL without credentials');return u.href}
export function prepareCampaign(record){
 if(!record||typeof record!=='object'||Array.isArray(record))throw Error('Expected a source record');
 if(!Object.hasOwn(sources,record.source))throw Error('Unknown source');
 if(record.approvedForMarketing!==true)throw Error('Source must be approved for marketing use');
 const sourceId=requireText(record.sourceId,'sourceId'), title=requireText(record.title,'title');
 const url=publicUrl(record.destinationUrl,'destinationUrl');
 const input={type:sources[record.source],title,url,campaignName:record.campaignName??title,campaignId:record.campaignId??(record.source+':'+sourceId),description:record.description??'',cta:record.cta,format:record.format};
 const request=globalThis.CapitalSignalCampaign.buildRequest(input);
 return {schemaVersion:1,source:{system:record.source,id:sourceId,url:record.sourceUrl?publicUrl(record.sourceUrl,'sourceUrl'):null},campaign:input,renderRequest:request,approval:{renderAuthorized:false,publishAuthorized:false}};
}
export function prepareResourceHandoff({campaignId,title,packageUrl,audience,approvedForPartnerUse,visibility}={}){
 if(approvedForPartnerUse!==true)throw Error('Partner-use approval required');
 if(visibility!=='public')throw Error('Private packages must use the existing authenticated resource workflow');
 if(!Array.isArray(audience)||!audience.length||audience.some(x=>typeof x!=='string'||!x.trim()))throw Error('Explicit resource audience required');
 return {id:'capital-signal:'+requireText(campaignId,'campaignId'),title:requireText(title,'title'),category:'Marketing',description:'Approved Capital Signal campaign package.',href:publicUrl(packageUrl,'packageUrl'),audience:[...audience],keywords:['campaign','marketing','affiliate'],action:'Open campaign package'};
}
