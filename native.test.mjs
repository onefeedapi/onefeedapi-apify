import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {createHmac} from 'node:crypto';
import {nativeRun,offers} from './native.mjs';
const names=['xiaohongshu-search','xiaohongshu-comments','douyin-trends','douyin-media','wechat-articles'];
for(const name of names){
 const read=f=>readFileSync('actors/'+name+'/'+f,'utf8');
 const spec=JSON.parse(read('spec.json')), [id,price]=offers[spec.id];
 const env={ACTOR_ID:id,ACTOR_RUN_ID:'exampleRun1234567',APIFY_USER_ID:'exampleUser123456',APIFY_USER_IS_PAYING:'1',ONEFEED_RELAY_SECRET:'a'.repeat(64)};
 const input={mode:'apify',...(spec.required?{[spec.required]:'123'}:{})};
 function mock({paid=true,limit=1,rate=price,confirmed=1}={}){
   const charges=[];
   return {charges,isAtHome:()=>true,getChargingManager:()=>({
     getPricingInfo:()=>({isPayPerEvent:paid,perEventPrices:{'result-page':rate}}),
     calculateMaxEventChargeCountWithinLimit:()=>limit}),
     charge:async c=>{charges.push(c);return {chargedCount:confirmed}}};
 }
 test(name+' native price and signed single event',async()=>{
   assert.equal(read('native.mjs'),readFileSync('native.mjs','utf8'));
   if(name!=='wechat-articles')assert.equal(read('main.mjs'),readFileSync('native-main.mjs','utf8'));
   assert(JSON.parse(read('.actor/input.json')).properties.mode.enum.includes('apify'));
   const a=mock(),rows=[{id:'r',files:['https://example.org/media.mp4']}];
   const result=await nativeRun(spec,input,a,env,async (url,opts)=>{
     assert.equal(opts.headers['x-actor-signature'],createHmac('sha256',env.ONEFEED_RELAY_SECRET).update(opts.body).digest('hex'));
     assert.equal(JSON.parse(opts.body).paid,true);
     return Response.json({rows,nextCursor:'next'});
   });
   assert.equal(result.summary.priceUSD,price);
   assert.deepEqual(a.charges,[{eventName:'result-page',count:1,idempotencyKey:'page-'+env.ACTOR_RUN_ID}]);
 });
 test(name+' blocks invalid billing before any data request',async()=>{
   let calls=0;
   for(const [a,patch,e] of [[mock({limit:0})],[mock({paid:false})],[mock({rate:0})],[mock(),{apiKey:'key'}],[mock(),{cursor:'x'},{APIFY_USER_IS_PAYING:'0'}],[mock(),{},{ACTOR_ID:'other'}],[mock(),{},{ONEFEED_RELAY_SECRET:''}]]){
     await assert.rejects(nativeRun(spec,{...input,...patch},a,{...env,...e},()=>calls++));assert.equal(a.charges.length,0)
   }
   assert.equal(calls,0);
 });
 test(name+' empty, invalid, error, duplicate and unconfirmed',async()=>{
   const a=mock();
   for(const status of [409,429,502])await assert.rejects(nativeRun(spec,input,a,env,async()=>Response.json({},{status})));
   for(const rows of [[{}],[null],null,[{id:''}]])await assert.rejects(nativeRun(spec,input,a,env,async()=>Response.json({rows})));
   if(!spec.single)assert.equal((await nativeRun(spec,input,a,env,async()=>Response.json({rows:[]}))).summary.priceUSD,0);
   else await assert.rejects(nativeRun(spec,input,a,env,async()=>Response.json({rows:[{id:'abc'}]})));
   assert.equal(a.charges.length,0);
   await assert.rejects(nativeRun(spec,input,mock({confirmed:0}),env,async()=>Response.json({rows:[{url:'https://example.org/file'}]})),/not confirmed/);
 });
}

for (const name of names) test(name+' exports a catalog quote without disclosing input or buying data',async()=>{
  const root='./actors/'+name+'/';
  const {quoteRow}=await import(root+'native.mjs');
  const {run}=await import(root+'core.mjs');
  const spec=JSON.parse(readFileSync(root+'spec.json'));
  const mode=JSON.parse(readFileSync(root+'.actor/input.json')).properties.mode.prefill;
  assert.equal(mode,'preview');
  let count=0;
  const {summary}=await run(spec,{mode,apiKey:'private-example',query:'private-topic'},async(url,opts)=>{
    assert.equal(url.pathname,'/v1/catalog');
    assert(!opts.headers.Authorization);
    count++;
    return Response.json({code:'ok',data:{capabilities:[{id:spec.id,pricing:{price:'0.01',max_charge:'0.02'}}]}});
  });
  const row=quoteRow(spec,summary);
  assert.equal(count,1);
  assert.equal(row.resultFeeUSD,0);
  assert.equal(row.contentRows,0);
  assert.equal(row.apifyResultUSD,offers[spec.id][1]);
  assert.equal(row.oneFeedApiMaxUSD,'0.02');
  assert(!JSON.stringify(row).includes('private-'));
  assert.throws(()=>quoteRow(spec,{...summary,mode:'live'}));
});
