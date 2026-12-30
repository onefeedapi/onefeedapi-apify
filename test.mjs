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
   const r=await run(spec,live,async(u,opt)=>{n++;assert.equal(u.pathname,'/v1/'+spec.id.replaceAll('.','/'));assert.equal(opt.headers['X-Max-Price'],live.maxPrice);assert.equal(opt.headers['Idempotency-Key'],live.requestId);assert(!u.href.includes(live.apiKey));return reply(spec.fields.job?{item:{text:'sample'}}:spec.single?{item:{id:'12'}}:{items:[{id:'12'}]})});
   assert.equal(n,1);assert.deepEqual(r.rows,spec.fields.job?[{text:'sample'}]:[{id:'12'}]);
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
    const listing=JSON.parse(readFileSync('listings.json','utf8'))[names[i]];
    const manifest=read('.actor/actor.json');
    assert.equal(slug,listing.slug);
    assert.equal(manifest.title,listing.title);
    assert.equal(manifest.description,listing.description);
    assert(listing.title.length <= 60 && listing.description.length <= 250);
    const {offers}=await import('./native.mjs');
    assert(listing.description.includes('$'+offers[read('spec.json').id][1]+' per '));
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
for (const t of JSON.parse(readFileSync('research.json'))) test('packaged '+t.name,async()=>{
 const {run:exec}=await import('./actors/'+t.name+'/core.mjs');
 const spec=JSON.parse(readFileSync('actors/'+t.name+'/spec.json'));
 const opts={apiKey:'demo',mode:'live',maxPrice:'0.02',requestId:'demo-request-0001'};
 const live={...opts,[spec.required]:'example'};
 const mock=data=>async url=>{
  assert.equal(url.pathname,'/v1/'+t.id.replaceAll('.','/'));
  if(t.id==='wechat.posts.search')assert.equal(url.searchParams.get('type'),'article');
  return Response.json({code:'ok',data});
 };
 if(spec.fields.job){
  const p=await exec(spec,live,mock({item:{status:'processing',job:'hidden',retry_after_seconds:8}}));
  assert.equal(p.job,'hidden');assert.equal(p.summary.retryAfterSeconds,8);
  assert.equal(p.rows.length,0);assert(!JSON.stringify(p.summary).includes('hidden'));
  await assert.rejects(exec(spec,{...live,job:p.job},mock({})));
  const result=await exec(spec,{...opts,job:p.job},mock({item:{job:'hidden',text:'Hi'}}));
  assert.deepEqual(result.rows,[{text:'Hi'}]);
 }else{
  const r=await exec(spec,live,mock(spec.single?{item:{id:'1'}}:{items:[{metrics:{views:2000,comments:30}},{metrics:{comments:1}}]}));
  if(t.id==='douyin.users.videos.list')assert.equal(r.summary.commentsPerThousandViews,15);
  assert(r.rows.length>0);
 }
});
