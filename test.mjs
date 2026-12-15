import test from 'node:test';
import assert from 'node:assert/strict';
import {readdirSync,readFileSync} from 'node:fs';
import {run} from './core.mjs';
import Ajv from 'ajv';
for(const dir of readdirSync('actors')){
 const read=f=>JSON.parse(readFileSync('actors/'+dir+'/'+f));
 const spec=read('spec.json'), validate=new Ajv({strict:false}).compile(read('.actor/input.json'));
 const live={mode:'live',apiKey:'example-not-real',maxPrice:'0.02',requestId:'example-0000000001'};
 if(spec.required)live[spec.required]='123';
 const reply=data=>({ok:true,json:async()=>({code:'ok',data})});
 test(dir+' preview',async()=>{
   assert(validate({}));let n=0;
   const r=await run(spec,{},async(u,opt)=>{n++;assert.equal(u.pathname,'/v1/catalog');assert(!opt.headers.Authorization);return reply({capabilities:[{id:spec.id,pricing:{price:'0.02',supplier_prices:{}}}]})});
   assert.equal(n,1);assert.equal(r.summary.priceUSD,'0.02');assert(!JSON.stringify(r).includes('supplier'));
 });
 test(dir+' valid page',async()=>{
   assert(validate(live));let n=0;
   const r=await run(spec,live,async(u,opt)=>{n++;assert.equal(u.pathname,'/v1/'+spec.id.replaceAll('.','/'));assert.equal(opt.headers['X-Max-Price'],live.maxPrice);assert.equal(opt.headers['Idempotency-Key'],live.requestId);assert(!u.href.includes(live.apiKey));return reply(spec.single?{item:{id:'12'}}:{items:[{id:'12'}]})});
   assert.equal(n,1);assert.deepEqual(r.rows,[{id:'12'}]);
 });
 test(dir+' input guard',async()=>{
  let n=0;for(const patch of [{apiKey:''},{maxPrice:'0'},{requestId:'x'},{token:'secret'},{mode:'other'}])await assert.rejects(run(spec,{...live,...patch},()=>n++));
  assert.equal(n,0);
 });
 test(dir+' no retry or secret leaks',async()=>{
  let n=0;await assert.rejects(run(spec,live,async()=>{n++;throw Error(live.apiKey)}),e=>!e.message.includes(live.apiKey));assert.equal(n,1);
 });
}
