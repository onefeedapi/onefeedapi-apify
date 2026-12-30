# Apify 小红书、抖音和微信数据工具 · Apify Actors for RedNote, Douyin and WeChat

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

[下载三个免费工作流](https://github.com/onefeedapi/n8n-nodes-onefeedapi/releases/tag/apify-exports-v1)，先用内置样例检查导出结果。公众号样例中有两篇同名文章，按文章 ID 去重后，两篇都会保留。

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

[中文教程](README.zh-CN.md) · [English guide](README.en.md)

[免费注册并领取试用额度](https://onefeedapi.com/console/?utm_source=github&utm_medium=referral&utm_campaign=onefeedapi-apify&utm_content=readme_zh&capability=wechat.posts.search) · [查看定价](https://onefeedapi.com/zh/pricing/?utm_source=github&utm_medium=referral&utm_campaign=onefeedapi-apify&utm_content=readme_zh) · [Sign up for trial credit](https://onefeedapi.com/en/console/?utm_source=github&utm_medium=referral&utm_campaign=onefeedapi-apify&utm_content=readme_en&capability=wechat.posts.search) · [Pricing](https://onefeedapi.com/pricing/?utm_source=github&utm_medium=referral&utm_campaign=onefeedapi-apify&utm_content=readme_en)

先核对预览结果里的参数和费用，再决定是否取一页数据。预览不会在数据集中生成社媒记录。下表列出源码支持的接口，商店可直接打开的工具见原有发布清单。

Check the preview summary before buying a page. The five Store Actors export a price_preview row with zero content rows. Exclude that row when importing articles. The reference covers all source projects. Only the entries under Open a public Actor are live Store links.

<details>
<summary>按功能查看接口文档 · Endpoint reference</summary>

| 中文接口文档 | API reference |
|---|---|
| [B站视频搜索 · bilibili-search](https://onefeedapi.com/zh/apis/bilibili/videos/search/?utm_source=github&utm_medium=referral&utm_campaign=onefeedapi-apify&utm_content=reference_zh) | [Bilibili video search · bilibili-search](https://onefeedapi.com/apis/bilibili/videos/search/?utm_source=github&utm_medium=referral&utm_campaign=onefeedapi-apify&utm_content=reference_en) |
| [抖音视频评论 · douyin-comments](https://onefeedapi.com/zh/apis/douyin/videos/comments/list/?utm_source=github&utm_medium=referral&utm_campaign=onefeedapi-apify&utm_content=reference_zh) | [Douyin video comments · douyin-comments](https://onefeedapi.com/apis/douyin/videos/comments/list/?utm_source=github&utm_medium=referral&utm_campaign=onefeedapi-apify&utm_content=reference_en) |
| [抖音无水印视频和图片下载地址 · douyin-media](https://onefeedapi.com/zh/apis/douyin/videos/media/get/?utm_source=github&utm_medium=referral&utm_campaign=onefeedapi-apify&utm_content=reference_zh) | [Douyin video downloader, no watermark · douyin-media](https://onefeedapi.com/apis/douyin/videos/media/get/?utm_source=github&utm_medium=referral&utm_campaign=onefeedapi-apify&utm_content=reference_en) |
| [抖音热榜 · douyin-trends](https://onefeedapi.com/zh/apis/douyin/trends/list/?utm_source=github&utm_medium=referral&utm_campaign=onefeedapi-apify&utm_content=reference_zh) | [Douyin hot search board · douyin-trends](https://onefeedapi.com/apis/douyin/trends/list/?utm_source=github&utm_medium=referral&utm_campaign=onefeedapi-apify&utm_content=reference_en) |
| [抖音视频详情 · douyin-video](https://onefeedapi.com/zh/apis/douyin/videos/get/?utm_source=github&utm_medium=referral&utm_campaign=onefeedapi-apify&utm_content=reference_zh) | [Douyin video detail · douyin-video](https://onefeedapi.com/apis/douyin/videos/get/?utm_source=github&utm_medium=referral&utm_campaign=onefeedapi-apify&utm_content=reference_en) |
| [快手视频搜索 · kuaishou-search](https://onefeedapi.com/zh/apis/kuaishou/videos/search/?utm_source=github&utm_medium=referral&utm_campaign=onefeedapi-apify&utm_content=reference_zh) | [Kuaishou video search · kuaishou-search](https://onefeedapi.com/apis/kuaishou/videos/search/?utm_source=github&utm_medium=referral&utm_campaign=onefeedapi-apify&utm_content=reference_en) |
| [小红书用户资料 · rednote-profile](https://onefeedapi.com/zh/apis/xiaohongshu/users/get/?utm_source=github&utm_medium=referral&utm_campaign=onefeedapi-apify&utm_content=reference_zh) | [Xiaohongshu user profile · rednote-profile](https://onefeedapi.com/apis/xiaohongshu/users/get/?utm_source=github&utm_medium=referral&utm_campaign=onefeedapi-apify&utm_content=reference_en) |
| [TikTok 视频搜索 · tiktok-search](https://onefeedapi.com/zh/apis/tiktok/videos/search/?utm_source=github&utm_medium=referral&utm_campaign=onefeedapi-apify&utm_content=reference_zh) | [TikTok video search · tiktok-search](https://onefeedapi.com/apis/tiktok/videos/search/?utm_source=github&utm_medium=referral&utm_campaign=onefeedapi-apify&utm_content=reference_en) |
| [微信公众号文章列表 · wechat-articles](https://onefeedapi.com/zh/apis/wechat_mp/accounts/articles/list/?utm_source=github&utm_medium=referral&utm_campaign=onefeedapi-apify&utm_content=reference_zh) | [WeChat Official Account articles · wechat-articles](https://onefeedapi.com/apis/wechat_mp/accounts/articles/list/?utm_source=github&utm_medium=referral&utm_campaign=onefeedapi-apify&utm_content=reference_en) |
| [微信搜一搜视频号视频搜索 · wechat-channels](https://onefeedapi.com/zh/apis/wechat_channels/videos/search/?utm_source=github&utm_medium=referral&utm_campaign=onefeedapi-apify&utm_content=reference_zh) | [WeChat Channels video search · wechat-channels](https://onefeedapi.com/apis/wechat_channels/videos/search/?utm_source=github&utm_medium=referral&utm_campaign=onefeedapi-apify&utm_content=reference_en) |
| [微博实时搜索 · weibo-search](https://onefeedapi.com/zh/apis/weibo/posts/search/?utm_source=github&utm_medium=referral&utm_campaign=onefeedapi-apify&utm_content=reference_zh) | [Weibo realtime search · weibo-search](https://onefeedapi.com/apis/weibo/posts/search/?utm_source=github&utm_medium=referral&utm_campaign=onefeedapi-apify&utm_content=reference_en) |
| [小红书笔记评论 · xiaohongshu-comments](https://onefeedapi.com/zh/apis/xiaohongshu/notes/comments/list/?utm_source=github&utm_medium=referral&utm_campaign=onefeedapi-apify&utm_content=reference_zh) | [Xiaohongshu note comments · xiaohongshu-comments](https://onefeedapi.com/apis/xiaohongshu/notes/comments/list/?utm_source=github&utm_medium=referral&utm_campaign=onefeedapi-apify&utm_content=reference_en) |
| [小红书笔记搜索 · xiaohongshu-search](https://onefeedapi.com/zh/apis/xiaohongshu/notes/search/?utm_source=github&utm_medium=referral&utm_campaign=onefeedapi-apify&utm_content=reference_zh) | [Xiaohongshu note search · xiaohongshu-search](https://onefeedapi.com/apis/xiaohongshu/notes/search/?utm_source=github&utm_medium=referral&utm_campaign=onefeedapi-apify&utm_content=reference_en) |
| [YouTube 视频搜索 · youtube-search](https://onefeedapi.com/zh/apis/youtube/videos/search/?utm_source=github&utm_medium=referral&utm_campaign=onefeedapi-apify&utm_content=reference_zh) | [YouTube video search · youtube-search](https://onefeedapi.com/apis/youtube/videos/search/?utm_source=github&utm_medium=referral&utm_campaign=onefeedapi-apify&utm_content=reference_en) |
| [知乎问题回答 · zhihu-answers](https://onefeedapi.com/zh/apis/zhihu/questions/answers/list/?utm_source=github&utm_medium=referral&utm_campaign=onefeedapi-apify&utm_content=reference_zh) | [Zhihu question answers · zhihu-answers](https://onefeedapi.com/apis/zhihu/questions/answers/list/?utm_source=github&utm_medium=referral&utm_campaign=onefeedapi-apify&utm_content=reference_en) |

</details>

Fifteen standalone Node.js projects for public social data. Five are available on Apify. All fifteen can be built from source. Each folder contains its own Dockerfile, Actor definition, schemas and locked dependencies. These tools are maintained by OneFeedAPI.

[10 个可自行部署的工具 · Self-hosted options](#self-hosting) · [Offline examples](examples.json)

## Apify billing support

The five public projects support an optional `apify` mode. Check the Actor's Pricing tab before use. No key or request ID is needed in Apify mode. Choose `live` to use your own key instead. Never put credentials in a query.

| Tool | USD per successful result event |
|---|---|
| RedNote search, RedNote comments, WeChat article list | $0.03 per non-empty page |
| Douyin trends | $0.003 per non-empty page |
| Douyin media links | $0.0075 per video |

Apify free plans share three sample requests per account per day across the five tools, subject to capacity. Samples are limited to the first page and 20 rows. The event price is the same for smaller pages. No result fee applies to failed or empty lookups. The default remains `preview`.

## Open a public Actor

Start with `{"mode":"preview"}` to see price and input requirements. For live data, add the fields below in the input form alongside the key, spending limit and request ID described below. Replace sample IDs with public identifiers you have permission to use.

| Open in Apify | Example fields | How to use the output |
| --- | --- | --- |
| [RedNote note search](https://apify.com/onefeedapi/xiaohongshu-note-search) | `{"query":"commuter backpack","sort":"latest"}` | Compare titles and choose one note ID for comment analysis. |
| [RedNote comments](https://apify.com/onefeedapi/xiaohongshu-comment-export) | `{"id":"NOTE_ID","sort":"popular"}` | Export top-level comments as CSV and group recurring questions. |
| [Douyin trends](https://apify.com/onefeedapi/douyin-trends) | `{"board":"hot_search"}` | Save the ranking with its run time for a daily brief. |
| [Douyin video links](https://apify.com/onefeedapi/douyin-video-media-links) | `{"id":"VIDEO_ID"}` | Inspect available media metadata. The Actor does not download files. |
| [WeChat articles](https://apify.com/onefeedapi/wechat-official-account-articles) | `{"id":"PUBLIC_ACCOUNT_ID","tab":"articles"}` | Deduplicate article URLs before drafting a digest. |

Use the default dataset for live rows. Check the OUTPUT record for counts and a next cursor when supported. Request another page only after checking the cost. Use the same filters, a new request ID and the returned cursor.

## From Apify exports to Dify · 导出后直接分析

[OneFeedAPI on Dify](https://marketplace.dify.ai/plugin/onefeedapi/onefeedapi) · [接口与计费](https://onefeedapi.com/zh/pricing/?utm_source=github&utm_medium=referral&utm_campaign=dify-offline)

Download one workflow below, import the YAML as a Dify DSL and leave `payload` blank for a fictional example. The code node has no network requests, model dependency or credentials. Running a hosted workspace may incur platform charges. These workflows work independently of the plugin.

| Existing dataset | Download DSL | How to read the report |
| --- | --- | --- |
| [RedNote comments](https://apify.com/onefeedapi/xiaohongshu-comment-export) | [小红书评论高频问句](https://raw.githubusercontent.com/onefeedapi/dify-plugin-onefeedapi/main/workflows/rednote-faq.yml) | The example has four rows. One repeats a comment ID. Two distinct comments ask the same question. The count measures comments, not people. |
| [WeChat articles](https://apify.com/onefeedapi/wechat-official-account-articles) | [公众号文章阅读清单](https://raw.githubusercontent.com/onefeedapi/dify-plugin-onefeedapi/main/workflows/wechat-reading-list.yml) | Three sample rows become one link. One duplicates a URL and one uses another host. The workflow preserves query strings and removes fragments. |

在 Dify 导入 DSL，留空运行，确认 `demo` 为 true。再从 Apify 已有的 Dataset 导出 JSON 数组，或使用 OneFeedAPI 已保存的 data.items 响应。粘贴脱敏内容到 payload，避免使用包含密钥、用户身份或私人链接的原始数据。云工作区可能保存运行记录。预览模式的 OUTPUT 只有价格信息，无法用于分析。

问句模板读取 text 或 content，对中英文问号和常用疑问词做规则匹配。含义相近而措辞不同的提问会分开计数。阅读清单读取 title 和 url、link 或 article_url，只保留 mp.weixin.qq.com 的文章链接。结果最多显示 15 项，不会自动翻页。两份模板都不会打开链接。

## Self-hosting

These ten projects are available as source. Clone this repository and run the following with Node.js 22 or later from the repository root. The command checks local input handling against a mock response and prints the Git source URL for the selected Actor. No dependencies, credentials or network requests are needed for this check.

```sh
node check-example.mjs wechat-channels
node check-example.mjs wechat-channels '{"query":"城市骑行","sort":"popular"}'
```

在 Apify 创建自己的私有 Actor，选择 Git 源，粘贴命令输出的完整地址，保留末尾的子目录。构建后用 `{}` 预览价格。下表只列查询字段，实时运行前请替换占位 ID，并按上文配置限价、请求编号和加密密钥。离线检查不核验 ID 是否存在。请勿在命令行输入密钥。

In Apify, create a private Actor from the printed Git source, including the subdirectory. Build and preview with `{}`. Hosting may incur charges. For live runs replace placeholder IDs, then use the encrypted key field and spending controls above.

| Project | Query fields | Research tip |
| --- | --- | --- |
| [wechat-channels](actors/wechat-channels/) | `{"query": "城市骑行", "sort": "latest", "published_within": "week"}` | 视频号搜索 · Compare recent cycling videos within a week. Keep the query and time window fixed when paging. |
| [douyin-comments](actors/douyin-comments/) | `{"id": "VIDEO_ID"}` | 抖音评论 · Start with a public video ID. Keep top-level responses separate from nested replies. |
| [rednote-profile](actors/rednote-profile/) | `{"id": "CREATOR_ID"}` | 小红书主页 · Supply the creator ID from a note. A note ID identifies a different resource. |
| [bilibili-search](actors/bilibili-search/) | `{"query": "相机实测", "sort": "popular"}` | B 站视频 · Compare popular reviews with a second search sorted by latest. The rankings answer different questions. |
| [kuaishou-search](actors/kuaishou-search/) | `{"query": "家常菜", "duration": "1_to_5_min", "published_within": "month"}` | 快手视频 · Limit recipe research to clips between one and five minutes from the last month. |
| [weibo-search](actors/weibo-search/) | `{"query": "城市马拉松"}` | 微博帖子 · Preserve the original event wording for each page to avoid mixing different races. |
| [douyin-video](actors/douyin-video/) | `{"id": "VIDEO_ID"}` | 抖音详情 · Save the retrieval time with engagement counts before comparing snapshots of the same video. |
| [zhihu-answers](actors/zhihu-answers/) | `{"id": "QUESTION_ID"}` | 知乎回答 · Use a question ID from the question URL and deduplicate answer IDs when combining pages. |
| [tiktok-search](actors/tiktok-search/) | `{"query": "desk setup", "sort": "latest", "published_within": "week"}` | TikTok 搜索 · Collect recent desk setup examples. A one-week filter will move between runs. |
| [youtube-search](actors/youtube-search/) | `{"query": "mirrorless camera review", "sort": "relevance", "published_within": "year"}` | YouTube 搜索 · Start with relevance for a narrow camera topic and use a one-year window to exclude older models. |

## Source projects

| Actor | Live input | Result |
|---|---|---|
| [Xiaohongshu search](actors/xiaohongshu-search/) | query | One page of matching notes |
| [Xiaohongshu comments](actors/xiaohongshu-comments/) | note ID | Top-level comments for CSV export |
| [Douyin media](actors/douyin-media/) | video ID | Media metadata and links, not files |
| [Douyin trends](actors/douyin-trends/) | optional board | One ranking |
| [WeChat articles](actors/wechat-articles/) | public account ID | A page of articles |
| [Douyin Video Comments](actors/douyin-comments/) | id | Export top-level comments for a public Douyin video by its video ID. |
| [Douyin Video Details](actors/douyin-video/) | id | Read metadata and available engagement counts for one public Douyin video. |
| [Xiaohongshu Public Profile](actors/rednote-profile/) | id | Look up one public creator profile on Xiaohongshu by user ID. |
| [WeChat Channels Video Search](actors/wechat-channels/) | query | Find WeChat Channels videos by keyword with optional date and ordering filters. |
| [Kuaishou Video Search](actors/kuaishou-search/) | query | Search public Kuaishou videos by keyword, publication window and duration. |
| [Bilibili Video Search](actors/bilibili-search/) | query | Discover Bilibili videos for a topic and order results by relevance, popularity or recency. |
| [Weibo Post Search](actors/weibo-search/) | query | Collect one page of public Weibo posts matching a keyword or brand. |
| [TikTok Video Search](actors/tiktok-search/) | query | Find TikTok videos for a topic with optional publishing window and sort order. |
| [YouTube Video Search](actors/youtube-search/) | query | Find YouTube videos by keyword, relevance or popularity and publication period. |
| [Zhihu Question Answers](actors/zhihu-answers/) | id | Retrieve one page of public answers to a specific Zhihu question by ID. |

## Check the price first

Use Node.js 22 or 24. Run the following from the repository root.

```sh
npm ci --ignore-scripts
npm test
cd actors/xiaohongshu-search
node main.mjs
cat storage/key_value_stores/default/OUTPUT.json
```

With no input, the Actor reads the [public catalog](https://onefeedapi.com/v1/catalog). Preview requires no key and spends no OneFeedAPI credits. Apify may charge for compute and storage.

For live data select live, provide a restricted key using the encrypted input field and specify a maximum USD price and a unique request ID. Use one run per page. Successful empty pages may use credits. Failed requests are free. Never put credentials in source files, URLs, or public datasets.

[API documentation](https://onefeedapi.com/docs/?utm_source=github&utm_medium=referral&utm_campaign=onefeedapi-apify) · [Pricing](https://onefeedapi.com/pricing/?utm_source=github&utm_medium=referral&utm_campaign=onefeedapi-apify) · [Contact](mailto:support@onefeedapi.com)

## Rebuild

Download the public catalog as JSON outside this repository. Edit the root source files and run `node build.mjs /path/to/catalog.json` before testing. Each directory in actors can be deployed independently.

## 中文说明

默认预览仅查公开目录和价格。实时查询需自行配置受限密钥、单次美元限价及唯一请求编号。每次只取一页，不自动重试。抖音媒体工具只返回链接及元数据。请遵守平台规则并仅处理有权使用的数据。

**[Apify 输入检查](https://onefeedapi.com/zh/guides/xiaohongshu-note-comments/?utm_source=github&utm_medium=referral&utm_campaign=onefeedapi-apify&utm_content=field_note)**

先核对 Actor 的输入示例。预览输出里的价格和参数不能当作采集结果，真实模式需要单独配置密钥。

Look for data rows in the live dataset before exporting a spreadsheet.
