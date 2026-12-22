# WeChat Official Account Article Search · 微信公众号文章搜索与全文

Choose **one** starting point. Search returns article links, not the bodies of every result. Reading one selected article is a separate run. No automatic follow-up requests.

| Goal | Input for a preview | What to inspect after a live run |
|---|---|---|
| Find recent coverage | `{"query":"咖啡节","sort":"latest","published_within":"week"}` | Compare titles, publishers and links. Results exclude Channels videos. |
| Follow one publisher | `{"id":"gh_example","tab":"articles"}` | Replace the example with the original account ID, not a display name. |
| Read one public article | `{"url":"https://mp.weixin.qq.com/s/EXAMPLE"}` | Replace the placeholder with the public article link. Inspect text and publication time. |

**先搜再读**。想了解“咖啡节”最近一周的报道，用 query 搜索，再挑一条链接用 url 读正文。已知公众号原始 ID 则直接用 id。三种输入互斥。下一页保留原筛选项并传入 OUTPUT 的 nextCursor，翻页使用新的 requestId。若没有游标就停止。不要提交登录链接、Cookie 或私人凭据。

Preview is the default. It returns a catalog quote in OUTPUT, not a dataset. For live data, select **live**, set a restricted OneFeedAPI key in the secret field, a USD cap and a unique 16–64 character request ID. Check the Pricing tab before choosing Apify billing. Never put keys in shared examples.

[Keyword search](https://onefeedapi.com/apis/wechat/posts/search/) · [Publisher archive](https://onefeedapi.com/apis/wechat_mp/accounts/articles/list/) · [Article text](https://onefeedapi.com/apis/wechat_mp/articles/get/) · [Get a key](https://onefeedapi.com/console/?utm_source=apify&utm_campaign=onefeedapi-apify)
