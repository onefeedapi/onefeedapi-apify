# WeChat Official Account Article Search · 微信公众号文章搜索与全文

## Search with Apify credits · 无需 OneFeedAPI Key

In the [WeChat Actor](https://apify.com/onefeedapi/wechat-official-account-articles), open Input → JSON. To find publishers covering a coffee festival, paste this single request and check your run budget before starting.

```json
{"mode":"apify","query":"咖啡节","sort":"latest","published_within":"week"}
```

Open Dataset for the article list and OUTPUT for the count and next cursor. A non-empty search costs $0.03 in result fees, even for one row. Reading one article separately costs another $0.03 if it returns text. Two successful runs cost $0.06 in result fees. Platform charges may also apply. Empty pages have no result fee. If you only need headlines, stop after the search.

在输入页选 apify，填写关键词即可。不要填写 Key、价格上限或请求编号。结果列表可导出 CSV。要读其中一篇，请另开一次运行，只保留 mode 和 url 两项。默认 preview 仅显示接口报价，不生成文章列表。

Choose **one** starting point. Search returns article links, not the bodies of every result. Reading one selected article is a separate run. No automatic follow-up requests.

| Goal | Input for a preview | What to inspect after a live run |
|---|---|---|
| Find recent coverage | `{"query":"咖啡节","sort":"latest","published_within":"week"}` | Compare titles, publishers and links. Results exclude Channels videos. |
| Follow one publisher | `{"id":"gh_example","tab":"articles"}` | Replace the example with the original account ID, not a display name. |
| Read one public article | `{"url":"https://mp.weixin.qq.com/s/EXAMPLE"}` | Replace the placeholder with the public article link. Inspect text and publication time. |

**先搜再读**。想了解“咖啡节”最近一周的报道，用 query 搜索，再挑一条链接用 url 读正文。已知公众号原始 ID 则直接用 id。三种输入互斥。下一页保留原筛选项并传入 OUTPUT 的 nextCursor，仅 live 模式翻页需要新的 requestId。若没有游标就停止。不要提交登录链接、Cookie 或私人凭据。

Preview is the default. OUTPUT holds the API quote. Dataset contains a single `price_preview` row with a zero result fee. For a keyword quote try `{"mode":"preview","query":"咖啡节"}`. Compare `apifyResultUSD` with the separate key-based price before choosing a mode.

**如何检查导出结果**。预览行的 `contentRows` 为 0。正式搜索后，按原文链接去重，保留同题但来自不同公众号的报道。若只需要一篇正文，请把选中的公开链接替换到下面的示例里，移除原来的关键词和排序条件。

```json
{"mode":"apify","url":"https://mp.weixin.qq.com/s/REPLACE_WITH_PUBLIC_ARTICLE"}
```

For a second search page, reuse the keyword and filters and pass the returned cursor. A full-text lookup accepts a single public URL without a cursor. Stop if the list has no next cursor. For live data, select **live**, set a restricted OneFeedAPI key in the secret field, a USD cap and a unique 16–64 character request ID. The separate apify mode uses Apify billing. Never put keys in shared examples.

[Keyword search](https://onefeedapi.com/apis/wechat/posts/search/) · [Publisher archive](https://onefeedapi.com/apis/wechat_mp/accounts/articles/list/) · [Article text](https://onefeedapi.com/apis/wechat_mp/articles/get/) · [Get a key](https://onefeedapi.com/console/?utm_source=apify&utm_campaign=onefeedapi-apify)

## Preview without credentials

Run with {}. The Actor reads the OneFeedAPI public catalog and writes the price and parameter names to OUTPUT. Preview does not retrieve social content. Apify compute and storage may still cost money.

## Apify billing

Pay with Apify credits without a OneFeedAPI key. Choose **apify**, supply exactly one of **query**, **id**, **url**, and leave the three live billing fields empty. One successful non-empty page costs **$0.03**. No result fee on empty or failed lookups. A run fetches at most one page. A new run is a separate purchase, even for a repeated query.

Free Apify accounts can request up to three samples per day across these five tools, subject to shared capacity. Samples contain at most 20 first-page rows without a cursor. The same event price applies even to a single row. Apify credits are used. Limits reset at midnight UTC+8. Identical first-page queries by the same account may reuse data for up to one minute.

选择 apify，无需填写 OneFeedAPI Key。每次成功返回非空页收取 $0.03，空结果和查询失败不收结果费。自带 Key 请使用 live 模式。

Apify mode sends query parameters, account and run identifiers and plan status to OneFeedAPI for fulfillment and quota checks. Only use public content you are authorized to access.

## Live run

Select live, supply your own restricted OneFeedAPI key in the encrypted field, a positive maxPrice in USD and a unique requestId. Choose query, id or url. Use public data only. One run makes at most one live request, without automatic retries. Successful empty pages may use credits. Failed requests are free. Review usage before retrying.

- **id** — Enter the public identifier as text, not a URL.
- **tab** — Select one of the supported values. Options: articles, videos, images
- **cursor** — For another page, keep the same filters and use the previous nextCursor with a new request ID.

Live rows go to the default dataset. OUTPUT contains a summary and nextCursor when available. Restrict access to the stored results.

## Usage limits

Live mode uses your existing OneFeedAPI account credits. The USD limit applies to the data request only. It does not cap Apify charges. This independent integration is maintained by OneFeedAPI.
