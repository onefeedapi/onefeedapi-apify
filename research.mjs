import fs from 'node:fs';
const catalog=JSON.parse(fs.readFileSync(process.argv[2])).data.capabilities;
const tools=[
 ['rednote-note-details','RedNote Note Details','xiaohongshu.notes.get','id','Inspect a Xiaohongshu post by its 24-character note ID. Keep missing counts blank when comparing engagement.','id'],
 ['rednote-creator-analytics','RedNote Creator Analytics','xiaohongshu.pgy.creators.metrics','id','Compare organic and sponsored Xiaohongshu performance. Use a PGY creator ID and keep the same window across creators.','id window tab'],
 ['douyin-video-search','Douyin Video Search','douyin.videos.search','query','Find clips on Douyin, the Chinese counterpart to TikTok. Try 骑行 for cycling and keep the publication window fixed.','query sort published_within cursor'],
 ['douyin-account-analytics','Douyin Account Analytics','douyin.users.videos.list','id','Measure engagement across one page of public clips by Douyin creator ID. The summary uses only clips with positive views and reported comments.','id cursor'],
 ['douyin-comments','Douyin Video Comments','douyin.videos.comments.list','id','Export public top-level comments for a Douyin video ID. Use comment IDs to avoid counting pinned comments twice.','id cursor'],
 ['douyin-video-transcript','Douyin Video Transcript','douyin.videos.transcript.get','url','Transcribe a public Douyin video URL. Keep the returned timestamps for subtitle review and check names against the original audio.','url job'],
 ['wechat-article-search','WeChat Article Search','wechat.posts.search','query','Find WeChat Official Account coverage of a topic. Try 咖啡节 for coffee festivals. Search results are article references, not full texts.','query sort published_within cursor'],
 ['wechat-article-reader','WeChat Article Reader','wechat_mp.articles.get','url','Read one public mp.weixin.qq.com article. Retain the source URL and publication date when building an internal reading list.','url'],
 ['wechat-channels','WeChat Channels Video Search','wechat_channels.videos.search','query','Search public WeChat Channels videos by keyword. Try 短剧 and compare recent releases with popular clips.','query sort published_within cursor'],
 ['wechat-channels-transcript','WeChat Channels Transcript','wechat_channels.videos.transcript.get','url','Transcribe a public weixin.qq.com/sph/ video. A duration check precedes transcription. Review the total cap and available balance before starting.','url job']
];
const json=(f,x)=>fs.writeFileSync(f,JSON.stringify(x,null,2)+'\n');
const base=JSON.parse(fs.readFileSync('actors/douyin-comments/.actor/input.json')).properties;
const index=[];
for(const [name,title,id,required,desc,keys] of tools){
 const cap=catalog.find(c=>c.id===id&&c.status==='available');
 const d='actors/'+name+'/';
 fs.mkdirSync(d+'.actor',{recursive:true});
 const fields={};
 for(const k of keys.split(' ')){
   const f=cap.request_schema.find(a=>a.name===k);
   if(!f&&!(k==='cursor'&&cap.page))throw Error(id+' '+k);
   fields[k]={title:k.replaceAll('_',' '),type:'string',description:k==='job'?'Private retrieval credential. Leave URL blank when retrieving.':k==='cursor'?'Previous nextCursor, with the same filters.':f.doc_en||desc,...(f?.enum?{enum:f.enum}:{editor:'textfield'}),...(k==='job'?{isSecret:true}:{})};
 }
 const slug=title.toLowerCase().replaceAll(' ','-');
 const spec={id,required,single:id.endsWith('.get'),fields};
 json(d+'spec.json',spec);
 json(d+'.actor/input.json',{title,type:'object',schemaVersion:1,properties:{mode:base.mode,...fields,apiKey:base.apiKey,maxPrice:base.maxPrice,requestId:base.requestId},required:[]});
 json(d+'.actor/actor.json',{actorSpecification:1,name:slug,title,description:desc,version:'0.1',dockerfile:'../Dockerfile',input:'./input.json',output:'./output.json'});
 for(const file of ['Dockerfile','package.json','package-lock.json','core.mjs'])fs.copyFileSync(file,d+file);
 fs.copyFileSync('actors/douyin-video/.actor/output.json',d+'.actor/output.json');
 fs.copyFileSync('research-main.mjs',d+'main.mjs');
 const url='https://onefeedapi.com/apis/'+id.replaceAll('.','/')+'/';
 const sample=Object.fromEntries(cap.request_schema.filter(a=>a.name===required).map(a=>[a.name,required==='query'?a.example:required==='id'?'YOUR_PUBLIC_ID':id.startsWith('douyin')?'https://www.douyin.com/video/YOUR_ID':id.startsWith('wechat_mp')?'https://mp.weixin.qq.com/s/EXAMPLE':'https://weixin.qq.com/sph/EXAMPLE']));
 fs.writeFileSync(d+'README.md','# '+title+'\n\n'+desc+'\n\n## Preview first\n\nRun with {} for current pricing in OUTPUT. This reads the public catalog only. Apify compute and storage may have separate fees.\n\n## Fetch once\n\nIn the Input form, choose live, enter your own restricted [OneFeedAPI key](https://onefeedapi.com/en/console/), a positive USD maxPrice and a fresh requestId of 16–64 letters, numbers or hyphens. Supply '+required+' as text. [Field guide and fees]('+url+').\n\nExample public parameters (replace with your own authorized input)\n\n    '+JSON.stringify(sample)+'\n\nUse the Dataset for CSV or JSON. Review the OUTPUT record for billing and status. No retries. Failed requests are free, but successful empty pages may cost credits. Check usage after a timeout before starting again. Do not share private run storage.\n\n'+(fields.cursor?'For the next page copy nextCursor to cursor, keep the filters and use a new requestId. Stop on a missing or repeated cursor.\n':'')+(fields.job?'If processing, open the private key-value store record JOB. After retryAfterSeconds, enter only its job in place of url with the same key and a fresh requestId. Never resubmit the URL to poll. Protect the JOB record and delete it after retrieval. Do not publish a run or its storage.\n':''));
 fs.writeFileSync(d+'README.md',fs.readFileSync(d+'README.md','utf8').trimEnd()+'\n');
 index.push({name,slug,title,id,desc});
}
json('research.json',index);
fs.writeFileSync('RESEARCH.md','# Ten social research Actors\n\nThese are source packages. Store availability varies. Import a Git source into Apify using the branch and subdirectory below. Preview checks the catalog. Live mode uses your own OneFeedAPI credentials.\n\n'+index.map(t=>'## ['+t.title+'](actors/'+t.name+'/README.md)\n\n'+t.desc+'\n\n    https://github.com/onefeedapi/onefeedapi-apify.git#main:actors/'+t.name+'\n').join('\n'));
