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

test('all five public examples match their Actor schemas and requests', async () => {
  const docs = readFileSync('README.md','utf8');
  const names = ['xiaohongshu-search','xiaohongshu-comments','douyin-trends','douyin-media','wechat-articles'];
  const examples = [...docs.matchAll(/https:\/\/apify\.com\/onefeedapi\/([\w-]+)\) \| `(\{.*?\})`/g)];
  assert.equal(examples.length,names.length);
  for (const [i, [,slug,json]] of examples.entries()) {
    const read = f=>JSON.parse(readFileSync('actors/'+names[i]+'/'+f));
    assert.equal(slug,read('.actor/actor.json').title.toLowerCase().replaceAll(' ','-'));
    const args = JSON.parse(json);
    const input = {mode:'live',apiKey:'mock',maxPrice:'0.01',requestId:'example-0000000001',...args};
    assert(new Ajv({strict:false}).validate(read('.actor/input.json'),input));
    const spec = read('spec.json');
    const result = await run(spec,input,async url=>{
      assert.deepEqual(Object.fromEntries(url.searchParams),args);
      return {ok:true,json:async()=>({code:'ok',data:spec.single?{item:{id:'1'}}:{items:[{id:'1'}]}})};
    });
    assert.equal(result.rows.length,1);
  }
});

import {execFileSync} from 'node:child_process';
const examples=JSON.parse(readFileSync('examples.json'));
for(const [name,args] of Object.entries(examples)){
  test(name+' standalone offline input',()=>{
    const schema=JSON.parse(readFileSync('actors/'+name+'/.actor/input.json'));
    assert(new Ajv({strict:false}).validate(schema,args));
    const result=execFileSync(process.execPath,['check-example.mjs',name],{encoding:'utf8'});
    assert(result.includes('#main:actors/'+name));
  });
}
test('offline input rejects billing fields, invalid filters and missing keywords',()=>{
  for(const input of [{query:'test',apiKey:'mock'},{query:'test',sort:'invalid'},{}]){
    assert.throws(()=>execFileSync(process.execPath,['check-example.mjs','wechat-channels',JSON.stringify(input)],{stdio:'ignore'}));
  }
});
