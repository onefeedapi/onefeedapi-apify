# OneFeedAPI Actors for Apify

Fifteen standalone Node.js projects for public social data. Source distribution only. Each folder contains its own Dockerfile, Actor definition, schemas and locked dependencies. These tools are maintained by OneFeedAPI.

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
