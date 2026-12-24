import {createHmac} from 'node:crypto';

export const offers = {
  'wechat.posts.search': ['S0omo5ajw8K4anhTx',0.03],
  'wechat_mp.articles.get': ['S0omo5ajw8K4anhTx',0.03],
  'wechat_mp.accounts.articles.list': ['S0omo5ajw8K4anhTx',0.03],
  'xiaohongshu.notes.search': ['bYn3plMwsQDAHIKqm',0.03],
  'xiaohongshu.notes.comments.list': ['DQQ5O4kdh7cJdMWRT',0.03],
  'douyin.trends.list': ['djwdnunCfNYyW50J3',0.003],
  'douyin.videos.media.get': ['Df8dyqKGxbo2RemKf',0.0075],
};
const eventName='result-page';
const nonempty=value=>Array.isArray(value)?value.some(nonempty):
  value && typeof value==='object'?Object.values(value).some(nonempty):
  typeof value==='string'?!!value.trim():typeof value==='number';
function mediaUrl(value){
  if(typeof value==='string')return /^https?:\/\//i.test(value);
  return value && typeof value==='object' && Object.values(value).some(mediaUrl);
}

export async function nativeRun(spec,input,actorSdk,env=process.env,request=fetch){
  const {mode,apiKey,maxPrice,requestId,...params}=input;
  if(mode!=='apify'||apiKey||maxPrice||requestId)throw Error('Use live mode for a personal key. Clear all live billing fields in Apify mode.');
  const {ACTOR_ID:actor,ACTOR_RUN_ID:run,APIFY_USER_ID:user,ONEFEED_RELAY_SECRET:secret}=env;
  const [expected,price]=offers[spec.id]??[];
  if(!actorSdk.isAtHome()||!expected||actor!==expected||!run||!user||!secret||secret.length!==64)
    throw Error('Apify billing is not enabled here. Choose preview or live.');
  const paid=env.APIFY_USER_IS_PAYING==='1';
  if(!paid&&params.cursor) throw Error('Free plan samples cover only the first page.');
  for(const [k,v] of Object.entries(params)){
    if(!Object.hasOwn(spec.fields,k)||typeof v!=='string'||!v.trim()||v.length>4096||
      (spec.fields[k].enum&&!spec.fields[k].enum.includes(v)))throw Error('Invalid query parameter.');
    params[k]=v.trim();
  }
  if(spec.required&&!params[spec.required])throw Error('Missing '+spec.required);
  const manager=actorSdk.getChargingManager(),info=manager.getPricingInfo();
  if(!info.isPayPerEvent||info.perEventPrices?.[eventName]!==price||
      Object.keys(info.perEventPrices).length!==1)throw Error('Apify result pricing is not active. Use preview or live.');
  if(!(manager.calculateMaxEventChargeCountWithinLimit(eventName)>=1))throw Error('Your run budget is below one result charge.');
  const body=JSON.stringify({actor,run,user,paid,ts:Date.now(),params});
  const signature=createHmac('sha256',secret).update(body).digest('hex');
  let res;
  try {
    res=await request('https://onefeedapi.com/v1/integrations/apify',{method:'POST',body,
      headers:{'content-type':'application/json','x-actor-signature':signature},redirect:'error',signal:AbortSignal.timeout(145000)});
  }catch{throw Error('Data request failed. No result event submitted.')}
  if(res.status===429)throw Error('Daily capacity reached. Resets at 00:00 UTC+8. No result fee.');
  if(res.status===409)throw Error('Run already processed. Check storage before starting another run.');
  if(!res.ok)throw Error('Lookup unavailable. No result fee.');
  const {rows,nextCursor}=await res.json();
  if(!Array.isArray(rows)||rows.some(x=>!x||typeof x!=='object'||Array.isArray(x)||!nonempty(x))||
    (spec.single&&(spec.id==='wechat_mp.articles.get'
      ? rows.length>1 || (rows.length===1 && !String(rows[0].text??'').trim())
      : rows.length!==1||!mediaUrl(rows[0])))||(!paid&&rows.length>20))
    throw Error('No valid page. No result fee.');
  if(rows.length){
    const result=await actorSdk.charge({eventName,count:1,idempotencyKey:'page-'+run});
    if(result.chargedCount!==1) throw Error('Result payment not confirmed. Check the run before retrying.');
  }
  return {rows,summary:{mode,capability:spec.id,count:rows.length,priceUSD:rows.length?price:0,nextCursor:paid?nextCursor??null:null}};
}

// A quote is an exportable cost estimate, never a paid content event.
export function quoteRow(spec, summary) {
  const offer = offers[spec.id];
  if (!offer || summary.mode !== 'preview' || summary.capability !== spec.id)
    throw Error('No matching preview quote');
  return {
    recordType: 'price_preview', mode: 'preview', capability: spec.id,
    resultFeeUSD: 0, contentRows: 0,
    apifyResultUSD: offer[1], unit: spec.single ? 'non-empty result' : 'non-empty page',
    oneFeedApiPriceUSD: summary.priceUSD, oneFeedApiMaxUSD: summary.maxChargeUSD,
    requiredField: spec.required || null, acceptedFields: summary.parameters,
    nextStep: 'For data choose apify and confirm the run budget. Use live only with your own key.',
  };
}
