/* Shared content-to-campaign contract. Works in classic browser scripts and Node. */
(function(root){
'use strict';
const packs={
 distribution:[['blog','editorial','og'],['newsletter','publication','social'],['community','editorial','square'],['feed','editorial','portrait'],['story','editorial','story']],
 covers:['facebook','linkedin','personal','youtube','x'].map(p=>[p,'cover',p]),
 offer:[['offer','funding','social'],['feed','funding','portrait'],['story','funding','story']],
 video:[['thumbnail','video','thumbnail'],['social','video','square']],
 newsletter:[['newsletter','publication','social'],['feed','publication','portrait'],['community','editorial','square'],['story','publication','story']],
 community:[['group','editorial','square'],['feed','editorial','portrait'],['share','editorial','social']]
};
const profiles={
 article:{pack:'distribution',template:'editorial',category:'MOONSHINE CAPITAL / INSIGHTS',cta:'Read the article',image:'none'},
 newsletter:{pack:'newsletter',template:'publication',category:'THE FUNDING AGENCY BLUEPRINT',cta:'Read the edition',image:'none'},
 video:{pack:'video',template:'video',category:'MOONSHINE CAPITAL TV',cta:'Watch now',image:'cutout'},
 offer:{pack:'offer',template:'funding',category:'FUNDING OPTIONS',cta:'Explore funding',image:'none'},
 community:{pack:'community',template:'editorial',category:'COMMUNITY / DISCUSSION',cta:'Join the discussion',image:'none'}
};
function str(v,n,name,required=false){if(v===undefined||v===null){if(required)throw Error(name+' is required');return ''}if(typeof v!=='string'||v.length>n)throw Error(name+' must be text of at most '+n+' characters');const t=v.trim();if(required&&!t)throw Error(name+' is required');return t}
function buildRequest(input){
 if(!input||typeof input!=='object'||Array.isArray(input)||!Object.hasOwn(profiles,input.type))throw Error('Choose article, newsletter, video, offer or community');
 const p=profiles[input.type],headline=str(input.headline??input.title,220,'headline',true),url=str(input.url??input.destinationUrl,1000,'url',true);
 let u;try{u=new URL(url)}catch{throw Error('Use an absolute HTTP(S) destination URL')}if(!['http:','https:'].includes(u.protocol)||u.username||u.password)throw Error('Use an HTTP(S) destination without credentials');
 const format=input.format??'jpeg';if(!['png','jpeg'].includes(format))throw Error('Choose png or jpeg');
 const configuration={version:1,template:p.template,headline,subtitle:str(input.subtitle??input.description,300,'subtitle'),category:str(input.category??p.category,70,'category'),cta:str(input.cta??p.cta,70,'cta'),url,brandName:'Moonshine Capital',logo:'lockup',image:p.image,fit:'cover',accent:'#00ff66',format,composition:'signature'};
 return {schemaVersion:1,campaignId:input.campaignId==null?null:str(input.campaignId,100,'campaignId',true),campaignName:str(input.campaignName??headline,220,'campaignName',true),configuration,outputs:packs[p.pack].map(([channel,template,platform])=>({channel,template,platform}))}
}
for(const a of Object.values(packs)){a.forEach(Object.freeze);Object.freeze(a)}for(const p of Object.values(profiles))Object.freeze(p);
root.CapitalSignalCampaign=Object.freeze({packs:Object.freeze(packs),profiles:Object.freeze(profiles),buildRequest});
})(globalThis);
