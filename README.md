# OneFeedAPI Actors for Apify

Fifteen standalone Node.js projects for public social data. Five are available on Apify. All fifteen can be built from source. Each folder contains its own Dockerfile, Actor definition, schemas and locked dependencies. These tools are maintained by OneFeedAPI.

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

For live data select live, provide a restricted key using the encrypted input field and specify a maximum USD price and a unique request ID. Use one run per page. An empty page or an error can incur charges. Never put credentials in source files, URLs, or public datasets.

[API documentation](https://onefeedapi.com/docs/) · [Pricing](https://onefeedapi.com/pricing/) · [Contact](mailto:support@onefeedapi.com)

## Rebuild

Download the public catalog as JSON outside this repository. Edit the root source files and run `node build.mjs /path/to/catalog.json` before testing. Each directory in actors can be deployed independently.

## 中文说明

默认预览仅查公开目录和价格。实时查询需自行配置受限密钥、单次美元限价及唯一请求编号。每次只取一页，不自动重试。抖音媒体工具只返回链接及元数据。请遵守平台规则并仅处理有权使用的数据。

**[Apify 输入检查](https://onefeedapi.com/zh/guides/xiaohongshu-note-comments/?utm_source=github&utm_medium=referral&utm_campaign=onefeedapi-apify&utm_content=field_note)**

先核对 Actor 的输入示例。预览输出里的价格和参数不能当作采集结果，真实模式需要单独配置密钥。

Look for data rows in the live dataset before exporting a spreadsheet.
