import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {selectArticleInput} from './actors/wechat-articles/wechat.mjs';
import {run} from './actors/wechat-articles/core.mjs';
import {nativeRun} from './actors/wechat-articles/native.mjs';
import Ajv from 'ajv';
const read=f=>JSON.parse(readFileSync('actors/wechat-articles/'+f));
const base=read('spec.json'),validate=new Ajv({strict:false}).compile(read('.actor/input.json'));
const article='https://mp.weixin.qq.com/s/example';
const cases=[[{query:'茶',sort:'latest',published_within:'week',cursor:'next'},'wechat.posts.search'],[{id:'gh_sample'},base.id],[{url:article},'wechat_mp.articles.get']];
for(const [args,id] of cases)test('one call for '+id,async()=>{
  assert(validate(args));
  const [spec,params]=selectArticleInput(base,args);
  assert.equal(spec.id,id);
  const row={id:'a',text:'正文'};
  const data=spec.single?{item:row}:{items:[row]};
  let n=0;
  const result=await run(spec,{...params,mode:'live',requestId:'mock-request-0001',maxPrice:'0.02',apiKey:'mock'},async url=>{
    n++;assert.equal(url.pathname,'/v1/'+id.replaceAll('.','/'));
    if(args.query)assert.equal(url.searchParams.get('type'),'article');
    return Response.json({code:'ok',data});
  });
  assert.equal(n,1);assert.deepEqual(result.rows,[row]);
  let charges=0;
  const sdk={isAtHome:()=>true,getChargingManager:()=>({getPricingInfo:()=>({isPayPerEvent:true,perEventPrices:{'result-page':0.03}}),calculateMaxEventChargeCountWithinLimit:()=>1}),
    charge:async()=>({chargedCount:++charges})};
  const env={ACTOR_ID:'S0omo5ajw8K4anhTx',ACTOR_RUN_ID:'mock-run',APIFY_USER_ID:'mock-user',APIFY_USER_IS_PAYING:'1',ONEFEED_RELAY_SECRET:'a'.repeat(64)};
  for(const rows of [[],[row]])await nativeRun(spec,{...params,mode:'apify'},sdk,env,async()=>Response.json({rows}));
  assert.equal(charges,1);
});
test('no ambiguous purchases',()=>{
 for(const p of [{id:'x',query:'y'},{url:article,cursor:'c'},{url:'https://example.com/s/news'},{mode:'live'},{query:'x',tab:'articles'}])
   assert.throws(()=>selectArticleInput(base,p));
});
