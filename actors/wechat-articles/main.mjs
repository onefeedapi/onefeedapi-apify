import {selectArticleInput} from './wechat.mjs';
import {Actor} from 'apify';
import {readFileSync} from 'node:fs';
import {run} from './core.mjs';
import {nativeRun,quoteRow} from './native.mjs';
const baseSpec=JSON.parse(readFileSync('spec.json','utf8'));
await Actor.main(async()=>{
  const [spec,input]=selectArticleInput(baseSpec,await Actor.getInput()??{});
  const {rows,summary}=input.mode==='apify'?await nativeRun(spec,input,Actor):await run(spec,input);
  if(summary.mode==='preview') await Actor.pushData([quoteRow(spec,summary)]);
  else if(rows.length) await Actor.pushData(rows);
  await Actor.setValue('OUTPUT',summary);
});
