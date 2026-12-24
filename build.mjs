import {mkdirSync,writeFileSync,readFileSync,copyFileSync} from 'node:fs';
const catalog=JSON.parse(readFileSync(process.argv[2])).data.capabilities;
const specs=[
 ["douyin-comments", "Douyin Video Comments", "douyin.videos.comments.list", "id", "Export top-level comments for a public Douyin video by its video ID."],
 ["douyin-video", "Douyin Video Details", "douyin.videos.get", "id", "Read metadata and available engagement counts for one public Douyin video."],
 ["rednote-profile", "Xiaohongshu Public Profile", "xiaohongshu.users.get", "id", "Look up one public creator profile on Xiaohongshu by user ID."],
 ["wechat-channels", "WeChat Channels Video Search", "wechat_channels.videos.search", "query", "Find WeChat Channels videos by keyword with optional date and ordering filters."],
 ["kuaishou-search", "Kuaishou Video Search", "kuaishou.videos.search", "query", "Search public Kuaishou videos by keyword, publication window and duration."],
 ["bilibili-search", "Bilibili Video Search", "bilibili.videos.search", "query", "Discover Bilibili videos for a topic and order results by relevance, popularity or recency."],
 ["weibo-search", "Weibo Post Search", "weibo.posts.search", "query", "Collect one page of public Weibo posts matching a keyword or brand."],
 ["tiktok-search", "TikTok Video Search", "tiktok.videos.search", "query", "Find TikTok videos for a topic with optional publishing window and sort order."],
 ["youtube-search", "YouTube Video Search", "youtube.videos.search", "query", "Find YouTube videos by keyword, relevance or popularity and publication period."],
 ["zhihu-answers", "Zhihu Question Answers", "zhihu.questions.answers.list", "id", "Retrieve one page of public answers to a specific Zhihu question by ID."],

 ['xiaohongshu-search','Xiaohongshu Note Search','xiaohongshu.notes.search','query','Search public notes by keyword and filter by post type, recency or engagement.'],
 ['xiaohongshu-comments','Xiaohongshu Comment Export','xiaohongshu.notes.comments.list','id','Export a page of top-level public comments by note ID.'],
 ['douyin-media','Douyin Video Media Links','douyin.videos.media.get','id','Resolve a public video ID to media metadata and links. Only use content you have permission to access. This Actor does not download video files.'],
 ['wechat-articles','WeChat Official Account Articles','wechat_mp.accounts.articles.list','id','List public articles from one official account by its account ID.'],
 ['douyin-trends','Douyin Trends','douyin.trends.list',null,'Read a Douyin ranking such as hot searches, rising topics or music.']
];
for(const [name,title,id,required,desc] of specs){
 const cap=catalog.find(c=>c.id===id);
 if(!cap||cap.status!=='available')throw Error(id);
 const dir='actors/'+name+'/';
 mkdirSync(dir+'.actor',{recursive:true});
 const field=(title,description,extra={})=>({title,description,type:'string',editor:'textfield',...extra});
 const fields={};
 for(const f of cap.request_schema){
  if(f.name==='url')continue;
  fields[f.name]=field(f.name==='id'?'Public ID':f.name.replaceAll('_',' '),f.name==='id'?'Enter the public identifier as text, not a URL.':f.name==='query'?'A keyword or short phrase to search for.':f.enum?'Select one of the supported values.':f.name);
  if(f.enum){delete fields[f.name].editor;fields[f.name].enum=f.enum;}
 }
 if(cap.page && id!=='douyin.trends.list')fields.cursor=field('Cursor','For another page, keep the same filters and use the previous nextCursor with a new request ID.');
 const spec={id,required,single:id.endsWith('.get'),fields};
 const save=(file,data)=>writeFileSync(dir+file,JSON.stringify(data,null,2)+'\n');
 save('spec.json',spec);
 save('.actor/actor.json',{actorSpecification:1,name:'onefeedapi-'+name,title,description:desc,version:'0.1',dockerfile:'../Dockerfile',input:'./input.json',output:'./output.json'});
 save('.actor/input.json',{title,type:'object',schemaVersion:1,properties:{
 mode:{title:'Mode',description:'Preview checks pricing only. Live submits one metered request.',type:'string',enum:['preview','live'],default:'preview'},
 ...fields,apiKey:field('OneFeedAPI key','Use a dedicated restricted key only for live queries.',{isSecret:true}),
 maxPrice:field('USD cap','Maximum USD spend for this single request as a decimal string.'),
 requestId:field('Request ID','Use a unique ID per page, 16 to 64 letters, digits or hyphens. Reuse only for an identical retry.')
 },required:[]});
 save('.actor/output.json',{actorOutputSchemaVersion:1,title:'Results',properties:{summary:{type:'string',title:'Run summary',template:'{{links.apiDefaultKeyValueStoreUrl}}/records/OUTPUT'},items:{type:'string',title:'Live results',template:'{{links.apiDefaultDatasetUrl}}/items'}}});
 for(const f of ['core.mjs','main.mjs','Dockerfile','package.json','package-lock.json'])copyFileSync(f,dir+f);
 writeFileSync(dir+'README.md','# '+title+'\n\n'+desc+'\n\n## Preview without credentials\n\nRun with {}. The Actor reads the OneFeedAPI public catalog and writes the price and parameter names to OUTPUT. Preview does not retrieve social content. Apify compute and storage may still cost money.\n\n## Live run\n\nSelect live, supply your own restricted OneFeedAPI key in the encrypted field, a positive maxPrice in USD and a unique requestId. '+(required?'Required input: '+required+' (string). ':'')+'Use public data only. One run makes at most one live request, without automatic retries. Successful empty pages may use credits. Failed requests are free. Review usage before retrying.\n\n'+Object.entries(fields).map(([k,v])=>'- **'+k+'** — '+v.description+(v.enum?' Options: '+v.enum.join(', '):'')).join('\n')+'\n\nLive rows go to the default dataset. OUTPUT contains a summary and nextCursor when available. Restrict access to the stored results.\n\n## Usage limits\n\nLive mode uses your existing OneFeedAPI account credits. The USD limit applies to the data request only. It does not cap Apify charges. This independent integration is maintained by OneFeedAPI.\n');
}
await import('./package-native.mjs');
