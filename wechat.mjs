// One intent per run. Never turn a list of URLs into a paid fan-out.
export function selectArticleInput(spec, input) {
  if (spec.id !== 'wechat_mp.accounts.articles.list') return [spec,input];
  const {query,id,url,tab,sort,published_within,cursor,...common}=input;
  const keys=[query,id,url].filter(x=>x!==undefined);
  if (!keys.length && (!input.mode||input.mode==='preview')) return [spec,input];
  if (keys.length!==1 || typeof keys[0]!=='string' || !keys[0].trim())
    throw Error('Provide exactly one of query, id or url.');
  if (query!==undefined) {
    if(tab!==undefined || query.trim().length>120)throw Error('Use a short keyword without an account tab.');
    const fields={query:{},sort:{enum:['relevance','latest','popular']},published_within:{enum:['day','week','half_year']},cursor:{},type:{enum:['article']}};
    const args={...common,query,type:'article'};
    if(sort!==undefined)args.sort=sort;
    if(published_within!==undefined)args.published_within=published_within;
    if(cursor!==undefined)args.cursor=cursor;
    return [{id:'wechat.posts.search',required:'query',single:false,fields},args];
  }
  if(sort!==undefined || published_within!==undefined)throw Error('Search filters require query.');
  if(url!==undefined) {
    const u=URL.parse(url);
    if(!u||u.origin!=='https://mp.weixin.qq.com'||u.username||u.password||!/^\/s(\/[^/]+)?$/.test(u.pathname)||
        (u.pathname==='/s'&&!u.searchParams.has('__biz'))||tab!==undefined||cursor!==undefined)
      throw Error('Provide a public mp.weixin.qq.com/s article URL without paging options.');
    return [{id:'wechat_mp.articles.get',required:'url',single:true,fields:{url:{}}},{...common,url}];
  }
  return [spec,input];
}
