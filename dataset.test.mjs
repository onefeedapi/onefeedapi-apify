import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {quoteRow as quote} from './native.mjs';
for (const [folder,example] of Object.entries({
 'douyin-trends':{name:'City walks',rank:1,heat:0},
 'douyin-media':{post_id:'123',duration:10,files:[]},
 'wechat-articles':{title:'Coffee',url:'https://mp.weixin.qq.com/s/example'},
 'xiaohongshu-comments':{text:'Where can I buy it?',id:'c',post_id:'p'},
 'xiaohongshu-search':{id:'n',title:'Coffee',metrics:{}}
})) test(folder+' displays both preview and content',async()=>{
 const base='./actors/'+folder+'/';
 const read=f=>JSON.parse(readFileSync(base+f,'utf8'));
 const spec=read('spec.json'), dataset=read('.actor/actor.json').storages.dataset;
 const {quoteRow}=await import(base+'native.mjs');
 const sample={mode:'preview',capability:spec.id,parameters:Object.keys(spec.fields)};
 const row=quoteRow(spec,sample);
 assert.deepEqual(row,quote(spec,sample));
 assert.equal(dataset.actorSpecification,1);
 const {overview,results,quote:preview}=dataset.views;
 for (const view of [overview,results,preview]) {
   assert.equal(view.display.component,'table');
   const fields=view.transformation.fields;
   assert.equal(new Set(fields).size,fields.length);
   assert(!fields.some(f=>/apiKey|secret|token/i.test(f)));
 }
 for(const field of Object.keys(example))for(const view of [results,overview])assert(view.transformation.fields.includes(field));
 for(const field of preview.transformation.fields)assert(Object.hasOwn(row,field));
 assert(overview.transformation.fields.includes('apifyResultUSD'));
 assert.equal(read('.actor/input.json').properties.mode.default,'preview');
});
