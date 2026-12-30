import {readFileSync,writeFileSync,copyFileSync} from 'node:fs';
import {offers} from './native.mjs';

for(const name of ['xiaohongshu-search','xiaohongshu-comments','douyin-trends','douyin-media','wechat-articles']){
  const dir='actors/'+name+'/';
  const read=f=>readFileSync(dir+f,'utf8');
  const spec=JSON.parse(read('spec.json')),schema=JSON.parse(read('.actor/input.json'));
  const price=offers[spec.id][1];
  const unit=spec.single?'video media result':'non-empty page';
  const mode=schema.properties.mode;
  mode.enum=['preview','apify','live'];
  mode.enumTitles=['Preview · Export price and input requirements only','Pay via Apify · No API key','Live with your own OneFeedAPI key'];
  mode.description='Preview never requests live data. Apify mode uses Apify credits, $'+price+' per '+unit+'. Live uses your own OneFeedAPI credits.';
  if(schema.properties.cursor)schema.properties.cursor.description='Paid plans can continue with nextCursor. Keep filters unchanged. In live mode, use a new request ID.';
  writeFileSync(dir+'.actor/input.json',JSON.stringify(schema,null,2)+'\n');
  copyFileSync('native-main.mjs',dir+'main.mjs');
  copyFileSync('native.mjs',dir+'native.mjs');
  writeFileSync(dir+'Dockerfile',readFileSync('Dockerfile','utf8').replace('core.mjs main.mjs','core.mjs native.mjs main.mjs'));
  const doc=read('README.md').replace(/## Apify billing[\s\S]*?(?=## Live run)/,'');
  const text=[
    '## Apify billing',
    '',
    'Pay with Apify credits without a OneFeedAPI key. Choose **apify**, '+(spec.required?'enter **'+spec.required+'**, ':'choose a board, ')+'and leave the three live billing fields empty. One successful '+unit+' costs **$'+price+'**. No result fee on empty or failed lookups. A run fetches at most one page. A new run is a separate purchase, even for a repeated query.',
    '',
    'Free Apify accounts can request up to three samples per day across these five tools, subject to shared capacity. '+(spec.single?'One result per lookup.':'Samples contain at most 20 first-page rows without a cursor. The same event price applies even to a single row.')+' Apify credits are used. Limits reset at midnight UTC+8. '+(spec.single?'':'Identical first-page queries by the same account may reuse data for up to one minute. '),
    '',
    '选择 apify，无需填写 OneFeedAPI Key。每次成功返回'+(spec.single?'视频媒体链接':'非空页')+'收取 $'+price+'，空结果和查询失败不收结果费。自带 Key 请使用 live 模式。',
    '',
    'Apify mode sends query parameters, account and run identifiers and plan status to OneFeedAPI for fulfillment and quota checks. Only use public content you are authorized to access.',
    '',''
  ].map(s=>s.trimEnd()).join('\n');
  let output=doc.replace('## Live run',()=>text+'## Live run');
  // The WeChat guide links each of its three operations separately.
  if(name!=='wechat-articles'){
    const url='https://onefeedapi.com/apis/'+spec.id.replaceAll('.','/')+'/';
    if(!output.includes(url)) output=output.trimEnd()+'\n\n[API reference · '+spec.id+']('+url+')\n';
  }
  writeFileSync(dir+'README.md',output);
}

await import('./upgrade.mjs');

// Store URLs are stable even when the display titles change.
const listings=JSON.parse(readFileSync('listings.json','utf8'));
for (const [folder,{title,description}] of Object.entries(listings)) {
  const path='actors/'+folder+'/.actor/actor.json';
  const manifest=JSON.parse(readFileSync(path,'utf8'));
  writeFileSync(path,JSON.stringify({...manifest,title,description},null,2)+'\n');
}
