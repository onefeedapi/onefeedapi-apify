# Apify Actors for RedNote, Douyin and WeChat

## Plan one search before running an Actor · 先估算再运行

Choose Preview to inspect requirements. A preview row contains no social data. For a paid request, select Pay via Apify and set a run limit. Keep personal API key fields blank in that mode. Prices below cover result events only. Check the Store for current pricing and platform fees.

| Start with | Provide | Result charge |
|---|---|---|
| [WeChat Official Account articles](https://apify.com/onefeedapi/wechat-official-account-articles) | One keyword, account ID or article URL | $0.03 per non-empty page |
| [Xiaohongshu note search](https://apify.com/onefeedapi/xiaohongshu-note-search) | A keyword such as 上海咖啡 | $0.03 per non-empty page |
| [RedNote comment export](https://apify.com/onefeedapi/xiaohongshu-comment-export) | The public ID of one selected note | $0.03 per non-empty page |
| [Douyin trending topics](https://apify.com/onefeedapi/douyin-trends) | One board, such as rising | $0.003 per non-empty page |
| [Douyin video links](https://apify.com/onefeedapi/douyin-video-media-links) | An authorized video ID | $0.0075 per video result |

One note search and two comment pages would cost $0.09 in result fees. A page can contain multiple records. Reuse an existing dataset before ordering another page.

Run `node budget.mjs --xiaohongshu-search 1 --xiaohongshu-comments 2` locally with Node 22. [The calculator](budget.mjs) makes no requests and sets no account limits. [Compare saved exports in n8n](https://github.com/onefeedapi/n8n-nodes-onefeedapi/tree/main/examples/monitoring).

本地估算无需密钥。预览只展示输入要求和报价。按页计价的工具中，一页可能包含多条记录，平台费用另计。

[Download the three n8n workflows](https://github.com/onefeedapi/n8n-nodes-onefeedapi/releases/tag/apify-exports-v1) and test a saved export before paying for another run. For example, two WeChat articles can have the same headline. The sample keeps both IDs and removes just the repeated row.

## Apify example tasks

Preview shows pricing only. For comments or video files, add your own public ID before selecting a paid mode. Apify platform costs may apply.

[Shanghai coffee shops on RedNote](https://apify.com/onefeedapi/xiaohongshu-note-search/examples/rednote-shanghai-coffee) · [RedNote buying questions](https://apify.com/onefeedapi/xiaohongshu-comment-export/examples/rednote-product-questions) · [Rising Douyin topics](https://apify.com/onefeedapi/douyin-trends/examples/douyin-rising-topics) · [Authorized video files](https://apify.com/onefeedapi/douyin-video-media-links/examples/douyin-video-file-check) · [WeChat EV policy digest](https://apify.com/onefeedapi/wechat-official-account-articles/examples/wechat-ev-policy-news)

## Work with a saved export

Import the JSON file into n8n and run the sample first. The tutorial uses local data. Starting a separate Apify run or fetching live data can incur charges. Use the linked skill to interpret the results.

| Task / 任务 | Saved dataset | n8n JSON | Agent skill |
|---|---|---|---|
| WeChat · article IDs | [Apify](https://apify.com/onefeedapi/wechat-official-account-articles) | [Tutorial](https://github.com/onefeedapi/n8n-nodes-onefeedapi/releases/download/apify-exports-v1/wechat.json) | [wechat-brief](https://github.com/onefeedapi/skills/tree/main/wechat-brief) |
| RedNote · buying questions | [Apify](https://apify.com/onefeedapi/xiaohongshu-comment-export) | [Tutorial](https://github.com/onefeedapi/n8n-nodes-onefeedapi/releases/download/apify-exports-v1/rednote.json) | [comment-themes](https://github.com/onefeedapi/skills/tree/main/comment-themes) |
| Douyin · ranked topics | [Apify](https://apify.com/onefeedapi/douyin-trends) | [Tutorial](https://github.com/onefeedapi/n8n-nodes-onefeedapi/releases/download/apify-exports-v1/douyin.json) | [douyin-trend-brief](https://github.com/onefeedapi/skills/tree/main/douyin-trend-brief) |
| Douyin · FAQ | Manual JSON | [Tutorial](https://github.com/onefeedapi/n8n-nodes-onefeedapi/blob/main/examples/tutorials/douyin-faq.json) | [douyin-comment-faq](https://github.com/onefeedapi/skills/tree/main/douyin-comment-faq) |

### Open the right Actor · 直接打开工具

- RedNote · [Find notes by keyword](https://apify.com/onefeedapi/xiaohongshu-note-search) → [Export comments for one note](https://apify.com/onefeedapi/xiaohongshu-comment-export)
- Douyin · [Check current hot searches](https://apify.com/onefeedapi/douyin-trends) or [inspect a specific video](https://apify.com/onefeedapi/douyin-video-media-links)
- WeChat · [Search public account articles](https://apify.com/onefeedapi/wechat-official-account-articles)

Leave mode on preview to inspect pricing. A price_preview row is a quote, so exclude it from content counts. Choose apify only when you want to pay through Apify. [Check listing status without running Actors](store-check.py) with `python3 store-check.py`.

[Ten research Actors · RedNote, Douyin and WeChat · 十个数据工具与使用示例](RESEARCH.md)

[微信公众号搜索 · WeChat article search](https://apify.com/onefeedapi/wechat-official-account-articles) — `{"mode":"apify","query":"咖啡节"}` · $0.03 per non-empty page, no OneFeedAPI key. 默认预览不查数据，选 apify 后按非空页计费。

[微信公众号关键词搜索、按账号列文、读取单篇全文 · WeChat search, archive and full text](actors/wechat-articles/README.md)

[简体中文](README.zh-CN.md) · [OneFeedAPI](README.md)

Check the preview summary before buying a page. The five Store Actors export a price_preview row with zero content rows. Exclude that row when importing articles. The reference covers all source projects. Only the entries under Open a public Actor are live Store links.

## Try the example and check the result

Run from the repository root.
```sh
node check-example.mjs wechat-channels
```
The local simulation prints /v1/wechat_channels/videos/search and a Git source URL for private deployment. Hosting can incur platform charges.

## Endpoint reference

- [Bilibili video search · bilibili-search](https://onefeedapi.com/apis/bilibili/videos/search/?utm_source=github&utm_medium=referral&utm_campaign=onefeedapi-apify&utm_content=reference_en)
- [Douyin video comments · douyin-comments](https://onefeedapi.com/apis/douyin/videos/comments/list/?utm_source=github&utm_medium=referral&utm_campaign=onefeedapi-apify&utm_content=reference_en)
- [Douyin video downloader, no watermark · douyin-media](https://onefeedapi.com/apis/douyin/videos/media/get/?utm_source=github&utm_medium=referral&utm_campaign=onefeedapi-apify&utm_content=reference_en)
- [Douyin hot search board · douyin-trends](https://onefeedapi.com/apis/douyin/trends/list/?utm_source=github&utm_medium=referral&utm_campaign=onefeedapi-apify&utm_content=reference_en)
- [Douyin video detail · douyin-video](https://onefeedapi.com/apis/douyin/videos/get/?utm_source=github&utm_medium=referral&utm_campaign=onefeedapi-apify&utm_content=reference_en)
- [Kuaishou video search · kuaishou-search](https://onefeedapi.com/apis/kuaishou/videos/search/?utm_source=github&utm_medium=referral&utm_campaign=onefeedapi-apify&utm_content=reference_en)
- [Xiaohongshu user profile · rednote-profile](https://onefeedapi.com/apis/xiaohongshu/users/get/?utm_source=github&utm_medium=referral&utm_campaign=onefeedapi-apify&utm_content=reference_en)
- [TikTok video search · tiktok-search](https://onefeedapi.com/apis/tiktok/videos/search/?utm_source=github&utm_medium=referral&utm_campaign=onefeedapi-apify&utm_content=reference_en)
- [WeChat Official Account articles · wechat-articles](https://onefeedapi.com/apis/wechat_mp/accounts/articles/list/?utm_source=github&utm_medium=referral&utm_campaign=onefeedapi-apify&utm_content=reference_en)
- [WeChat Channels video search · wechat-channels](https://onefeedapi.com/apis/wechat_channels/videos/search/?utm_source=github&utm_medium=referral&utm_campaign=onefeedapi-apify&utm_content=reference_en)
- [Weibo realtime search · weibo-search](https://onefeedapi.com/apis/weibo/posts/search/?utm_source=github&utm_medium=referral&utm_campaign=onefeedapi-apify&utm_content=reference_en)
- [Xiaohongshu note comments · xiaohongshu-comments](https://onefeedapi.com/apis/xiaohongshu/notes/comments/list/?utm_source=github&utm_medium=referral&utm_campaign=onefeedapi-apify&utm_content=reference_en)
- [Xiaohongshu note search · xiaohongshu-search](https://onefeedapi.com/apis/xiaohongshu/notes/search/?utm_source=github&utm_medium=referral&utm_campaign=onefeedapi-apify&utm_content=reference_en)
- [YouTube video search · youtube-search](https://onefeedapi.com/apis/youtube/videos/search/?utm_source=github&utm_medium=referral&utm_campaign=onefeedapi-apify&utm_content=reference_en)
- [Zhihu question answers · zhihu-answers](https://onefeedapi.com/apis/zhihu/questions/answers/list/?utm_source=github&utm_medium=referral&utm_campaign=onefeedapi-apify&utm_content=reference_en)

Use only public data you are authorized to process. Sample records are fictional. Live calls may incur charges. Review the price and set a budget before requesting another page. Review the Store pricing tab for platform fees.

[Sign up for trial credit](https://onefeedapi.com/en/console/?utm_source=github&utm_medium=referral&utm_campaign=onefeedapi-apify&utm_content=guide_en&capability=wechat.posts.search) · [Pricing](https://onefeedapi.com/pricing/?utm_source=github&utm_medium=referral&utm_campaign=onefeedapi-apify&utm_content=guide_en)

## Apify billing

Check the Store pricing tab for the result event before selecting `apify`. A non-empty page costs $0.03 for RedNote search, RedNote comments or WeChat articles, and $0.003 for Douyin trends. Douyin media costs $0.0075 per successful lookup. Failed and empty lookups have no result fee. Free plans use Apify credits and share three first-page attempts per day across the five tools, up to 20 rows per attempt, subject to capacity. Results can be cached for a minute. Each new run is a separate purchase.

Use `live` for your own key and OneFeedAPI account billing. Default `preview` shows OneFeedAPI catalog rates, not Apify event prices.
