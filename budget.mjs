// Offline upper estimate for result events only. No Actor or account access.
import {offers} from './native.mjs';
import {readFileSync} from 'node:fs';
import {parseArgs} from 'node:util';
const names=['wechat-articles','xiaohongshu-search','xiaohongshu-comments','douyin-trends','douyin-media'];
const {values}=parseArgs({options:Object.fromEntries(names.map(n=>[n,{type:'string'}]))});
let sum=0n;
for (const name of names){
  const count=values[name]??'0';
  if(!/^(0|[1-9][0-9]{0,6})$/.test(count))throw Error('Use whole event counts from 0 to 9999999');
  const {id}=JSON.parse(readFileSync(new URL('./actors/'+name+'/spec.json',import.meta.url)));
  const price=BigInt(Math.round(offers[id][1]*10000));
  sum+=price*BigInt(count);
  console.log(name, count, 'events at USD', Number(price)/10000);
}
console.log('Estimated result charges USD '+sum/10000n+'.'+String(sum%10000n).padStart(4,'0'));
console.log('Excludes platform usage and storage. Verify current prices in Apify before running.');
