import '../content-campaign.js';
const shared=globalThis.CapitalSignalCampaign;
export const contentSchema={type:'object',additionalProperties:false,required:['type','title','url'],properties:{
 type:{type:'string',enum:Object.keys(shared.profiles)},title:{type:'string',minLength:1,maxLength:220},url:{type:'string',maxLength:1000,description:'Approved absolute HTTP(S) destination. Metadata only; never fetched.'},description:{type:'string',maxLength:300},category:{type:'string',maxLength:70},cta:{type:'string',maxLength:70},campaignName:{type:'string',maxLength:220},campaignId:{type:'string',maxLength:100},format:{type:'string',enum:['jpeg','png']}
}};
export const channelSchema={type:'string',pattern:'^[a-zA-Z0-9_-]{1,40}$',description:'A channel from the compiled campaign plan'};
export function compile(input,channel){
 if(!input||typeof input!=='object'||Array.isArray(input)||Object.keys(input).some(k=>!Object.hasOwn(contentSchema.properties,k)))throw Error('Use the documented content fields only');
 for(const k of contentSchema.required)if(typeof input[k]!=='string'||!input[k].trim())throw Error(k+' is required');
 for(const [k,v] of Object.entries(input))if(typeof v!=='string'||(contentSchema.properties[k].maxLength&&v.length>contentSchema.properties[k].maxLength))throw Error('Invalid '+k);
 const request=shared.buildRequest(input);
 if(channel!==undefined){const o=request.outputs.find(o=>o.channel===channel);if(!o)throw Error('Unknown channel; compile the campaign first');request.outputs=[o]}
 return request;
}
export function prepare(mode,content,channel,confirmed){
 if(!['plan','single','batch'].includes(mode))throw Error('Unknown mode');
 if(mode==='single'&&typeof channel!=='string')throw Error('Select a channel');
 if(mode!=='single'&&channel!==undefined)throw Error('Channel is only allowed for single rendering');
 if(mode!=='plan'&&confirmed!==true)throw Error('Explicit render confirmation required');
 return compile(content,channel)
}
