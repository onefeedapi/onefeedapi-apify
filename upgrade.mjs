import {readFileSync,writeFileSync,copyFileSync} from 'node:fs';
const dir='actors/wechat-articles/';
const read=f=>readFileSync(dir+f,'utf8');
const save=(f,o)=>writeFileSync(dir+f,JSON.stringify(o,null,2)+'\n');
const schema=JSON.parse(read('.actor/input.json'));
const {mode,...props}=schema.properties;
const field=(title,description,values)=>({title,description,type:'string',...(values?{enum:values}:{editor:'textfield'})});
schema.properties={mode,query:field('Search keyword · 文章关键词','Choose one input only: query, id or url. Searches articles only.'),
 url:field('Article URL · 正文链接','Public HTTPS mp.weixin.qq.com/s link for one article. No cursor.'),
 sort:field('Keyword order','Only for keyword search.',['relevance','latest','popular']),
 published_within:field('Keyword time window','Only for keyword search.',['day','week','half_year']),...props};
schema.properties.tab.description='Only with account id. Leave blank for keyword or URL.';
save('.actor/input.json',schema);
const actor=JSON.parse(read('.actor/actor.json'));
actor.description='Search WeChat articles by keyword, list posts by account ID or read a public article URL. One request per run.';
save('.actor/actor.json',actor);
copyFileSync('wechat.mjs',dir+'wechat.mjs');
writeFileSync(dir+'main.mjs',"import {selectArticleInput} from './wechat.mjs';\n"+readFileSync('native-main.mjs','utf8')
  .replace('const spec=', 'const baseSpec=').replace('const input=await Actor.getInput()??{};', 'const [spec,input]=selectArticleInput(baseSpec,await Actor.getInput()??{});'));
writeFileSync(dir+'Dockerfile',read('Dockerfile').replace('native.mjs main.mjs','native.mjs wechat.mjs main.mjs'));
const doc=read('README.md');
writeFileSync(dir+'README.md',readFileSync('wechat-intro.md','utf8')+'\n'+doc.slice(doc.indexOf('## Preview without credentials')).replace('enter **id**','supply exactly one of **query**, **id**, **url**').replace('Required input: id (string).','Choose query, id or url.'));
