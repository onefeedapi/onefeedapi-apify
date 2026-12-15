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
    if(spec.required && !url.searchParams.get(spec.required))throw Error('Missing '+spec.required);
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
  return {rows,summary:{mode,capability:spec.id,count:rows.length,requestId:body.request_id,priceUSD:body.meta?.billing?.amount,nextCursor:body.page?.next_cursor??null}};
}
