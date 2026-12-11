import test from 'node:test';
import assert from 'node:assert/strict';
import {readFile} from 'node:fs/promises';
import {buildRequest,verifyArchive} from '../integrations/client.mjs';
import {validate,renderRequest,archive} from '../server/render.mjs';
const examples=JSON.parse(await readFile(new URL('../examples/content-campaigns.json',import.meta.url),'utf8'));
test('five content profiles compile to the existing API contract',()=>{const counts={article:5,newsletter:4,video:2,offer:3,community:3};for(const e of examples){const req=buildRequest(e);assert.equal(req.outputs.length,counts[e.type]);assert.equal(req.configuration.headline,e.title);assert.equal(req.configuration.url,e.url);assert.equal(req.configuration.format,'jpeg');assert.doesNotThrow(()=>validate(req));assert.equal(new Set(req.outputs.map(o=>o.channel)).size,req.outputs.length)}});
test('invalid content fails closed; offer copy is not invented',()=>{const e=examples[3];assert.equal(buildRequest({...e,description:''}).configuration.subtitle,'');for(const patch of [{type:'unknown'},{url:'javascript:alert(1)'},{url:'https://user:pass@example.com/'},{title:'x'.repeat(221)},{title:'  '},{format:'svg'}])assert.throws(()=>buildRequest({...e,...patch}));});
test('real distribution pack renders and archive checks validate',async()=>{const req=buildRequest(examples[0]);const normalized=validate(req);const files=await renderRequest(normalized);const zipped=archive(normalized,files);const manifest=verifyArchive(zipped,req);assert.equal(manifest.outputs.length,5);assert.ok(zipped.length<=4000000);assert.throws(()=>verifyArchive(zipped,{...req,campaignName:'wrong'}))});
