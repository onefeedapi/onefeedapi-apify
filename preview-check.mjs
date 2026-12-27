import {readFileSync} from 'node:fs'
import assert from 'node:assert/strict'
import {quoteRow} from './native.mjs'
import {run} from './core.mjs'
// A saved public catalog replaces all requests, including preview requests.
const catalog=JSON.parse(readFileSync(process.argv[2],'utf8'))
for (const name of ['xiaohongshu-search','xiaohongshu-comments','douyin-trends','douyin-media','wechat-articles']) {
  const spec=JSON.parse(readFileSync('actors/'+name+'/spec.json','utf8'))
  const {summary}=await run(spec,{mode:'preview'},async url=>{
    assert.equal(String(url),'https://onefeedapi.com/v1/catalog')
    return Response.json(catalog)
  })
  const row=quoteRow(spec,summary)
  assert.equal(row.resultFeeUSD,0)
  assert.equal(row.contentRows,0)
  assert.ok(row.apifyResultUSD>0)
  console.log(name,row.recordType,row.apifyResultUSD)
}
