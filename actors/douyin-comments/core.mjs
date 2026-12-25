const base = 'https://onefeedapi.com/v1/';
export async function run(spec,input,request=fetch) {
  const {mode='preview',apiKey,maxPrice,requestId, ...args}=input;
  const preview=mode==='preview';
  if(!preview && mode!=='live') throw Error('Choose preview or live');
  const headers={Accept:'application/json'};
  const url=new URL(preview?'catalog':spec.id.replaceAll('.','/'),base);
  if(!preview) {
    if(!apiKey || /\s/.test(apiKey) || !/^[a-zA-Z0-9-]{16,64}$/.test(requestId??'') ||
       !/^(0|[1-9]\d*)(\.\d{1,6})?$/.test(maxPrice??'') || !(Number(maxPrice)>0)) {
      throw Error('Live runs require a key, positive USD limit and unique request ID');
    }
    for(const [k,v] of Object.entries(args)) {
      if(!Object.hasOwn(spec.fields,k) || typeof v!=='string' || !v.trim() || v.length>4096 ||
          (spec.fields[k].enum && !spec.fields[k].enum.includes(v))) throw Error('Invalid input parameter');
      url.searchParams.set(k,v.trim());
    }
    if (spec.id==='wechat.posts.search') url.searchParams.set('type','article');
    if (args.job && Object.keys(args).length!==1) throw Error('Supply job alone');
    if (spec.required && !args.job && !url.searchParams.get(spec.required))throw Error('Missing '+spec.required);
    headers.Authorization='Bearer '+apiKey;
    headers['X-Max-Price']=maxPrice;
    headers['Idempotency-Key']=requestId;
  }
  let body;
  try {
    const res=await request(url,{headers,redirect:'error',signal:AbortSignal.timeout(150000)});
    if(!res.ok)throw Error();
    body=await res.json();
    if(body.code!=='ok')throw Error();
  } catch {throw Error('Request failed. Check usage before retrying.');}
  if(preview){
    const cap=body.data.capabilities.find(c=>c.id===spec.id);
    if(!cap?.pricing)throw Error('Capability unavailable');
    return {rows:[],summary:{mode,capability:spec.id,priceUSD:cap.pricing.price,maxChargeUSD:cap.pricing.max_charge,
      status:cap.status,parameters:Object.keys(spec.fields),requiredForLive:spec.required||null}};
  }
  const rows=spec.single?[body.data?.item??body.data]:body.data?.items;
  if(!Array.isArray(rows)||rows.some(x=>!x||typeof x!=='object'||Array.isArray(x)))throw Error('Unexpected response. Check usage before retrying.');
  const summary={mode,capability:spec.id,count:rows.length,requestId:body.request_id,priceUSD:body.meta?.billing?.amount,nextCursor:body.page?.next_cursor??null};
  if(spec.fields.job){
    const {job,...item}=rows[0];
    if(job && (item.status==='processing'||body.meta?.result_status==='processing'||!item.text))
      return {rows:[],job,summary:{...summary,count:0,status:'processing',retryAfterSeconds:item.retry_after_seconds||5,record:'JOB'}};
    if(!item.text)throw Error('Missing transcript. Check usage before retrying.');
    return {rows:[item],summary:{...summary,status:'complete'}};
  }
  if(spec.id==='douyin.users.videos.list'){
    const valid=rows.filter(({metrics:m})=>Number.isFinite(m?.views)&&m.views>0&&Number.isFinite(m.comments));
    const total=k=>valid.reduce((n,r)=>n+r.metrics[k],0);
    summary.coveredClips=valid.length;
    summary.commentsPerThousandViews=valid.length?+(total('comments')*1000/total('views')).toFixed(2):null;
  }
  return {rows,summary};
}
