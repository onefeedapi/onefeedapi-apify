import {Actor} from 'apify';
import {readFileSync} from 'node:fs';
import {run} from './core.mjs';
const spec=JSON.parse(readFileSync('spec.json','utf8'));
await Actor.main(async()=>{
  const {rows,summary}=await run(spec,await Actor.getInput()??{});
  if(rows.length)await Actor.pushData(rows);
  await Actor.setValue('OUTPUT',summary);
});
