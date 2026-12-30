# Apify 小红书、抖音和微信数据工具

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

[下载三个免费工作流](https://github.com/onefeedapi/n8n-nodes-onefeedapi/releases/tag/apify-exports-v1)，先用内置样例检查导出结果。公众号样例中有两篇同名文章，按文章 ID 去重后，两篇都会保留。

## Apify 示例任务

预览仅显示报价。评论和视频任务需填写有权使用的公开 ID，再选择付费模式。Apify 可能另收平台费用。

[上海咖啡店新笔记](https://apify.com/onefeedapi/xiaohongshu-note-search/examples/rednote-shanghai-coffee) · [小红书商品询价评论](https://apify.com/onefeedapi/xiaohongshu-comment-export/examples/rednote-product-questions) · [抖音上升趋势](https://apify.com/onefeedapi/douyin-trends/examples/douyin-rising-topics) · [授权抖音视频媒体信息](https://apify.com/onefeedapi/douyin-video-media-links/examples/douyin-video-file-check) · [微信公众号新能源车政策周报](https://apify.com/onefeedapi/wechat-official-account-articles/examples/wechat-ev-policy-news)

## 用现有数据试跑

下载 JSON 并导入 n8n，先运行内置样例，再换成脱敏数据。练习不会发起采集。另行运行 Apify 或查询实时数据可能产生费用。右栏技能用于整理后续分析。

| Task / 任务 | Saved dataset | n8n JSON | Agent skill |
|---|---|---|---|
| WeChat · article IDs | [Apify](https://apify.com/onefeedapi/wechat-official-account-articles) | [Tutorial](https://github.com/onefeedapi/n8n-nodes-onefeedapi/releases/download/apify-exports-v1/wechat.json) | [wechat-brief](https://github.com/onefeedapi/skills/tree/main/wechat-brief) |
| RedNote · buying questions | [Apify](https://apify.com/onefeedapi/xiaohongshu-comment-export) | [Tutorial](https://github.com/onefeedapi/n8n-nodes-onefeedapi/releases/download/apify-exports-v1/rednote.json) | [comment-themes](https://github.com/onefeedapi/skills/tree/main/comment-themes) |
| Douyin · ranked topics | [Apify](https://apify.com/onefeedapi/douyin-trends) | [Tutorial](https://github.com/onefeedapi/n8n-nodes-onefeedapi/releases/download/apify-exports-v1/douyin.json) | [douyin-trend-brief](https://github.com/onefeedapi/skills/tree/main/douyin-trend-brief) |
| Douyin · FAQ | Manual JSON | [Tutorial](https://github.com/onefeedapi/n8n-nodes-onefeedapi/blob/main/examples/tutorials/douyin-faq.json) | [douyin-comment-faq](https://github.com/onefeedapi/skills/tree/main/douyin-comment-faq) |

[Ten research Actors · RedNote, Douyin and WeChat · 十个数据工具与使用示例](RESEARCH.md)

[微信公众号搜索 · WeChat article search](https://apify.com/onefeedapi/wechat-official-account-articles) — `{"mode":"apify","query":"咖啡节"}` · $0.03 per non-empty page, no OneFeedAPI key. 默认预览不查数据，选 apify 后按非空页计费。

[微信公众号关键词搜索、按账号列文、读取单篇全文 · WeChat search, archive and full text](actors/wechat-articles/README.md)

[English](README.en.md) · [OneFeedAPI](README.md)

先核对预览结果里的参数和费用，再决定是否取一页数据。五个商店工具的预览会输出一行 price_preview 报价，导入社媒记录时请排除这行。下表列出源码支持的接口，商店可直接打开的工具见原有发布清单。

## 示例与结果核对

在仓库根目录运行。
```sh
node check-example.mjs wechat-channels
```
命令在本地模拟一页搜索，预期路径为 /v1/wechat_channels/videos/search。把打印出的 Git 地址用于私有部署。托管可能产生平台费用。

## 相关接口与参数

- [B站视频搜索 · bilibili-search](https://onefeedapi.com/zh/apis/bilibili/videos/search/?utm_source=github&utm_medium=referral&utm_campaign=onefeedapi-apify&utm_content=reference_zh)
- [抖音视频评论 · douyin-comments](https://onefeedapi.com/zh/apis/douyin/videos/comments/list/?utm_source=github&utm_medium=referral&utm_campaign=onefeedapi-apify&utm_content=reference_zh)
- [抖音无水印视频和图片下载地址 · douyin-media](https://onefeedapi.com/zh/apis/douyin/videos/media/get/?utm_source=github&utm_medium=referral&utm_campaign=onefeedapi-apify&utm_content=reference_zh)
- [抖音热榜 · douyin-trends](https://onefeedapi.com/zh/apis/douyin/trends/list/?utm_source=github&utm_medium=referral&utm_campaign=onefeedapi-apify&utm_content=reference_zh)
- [抖音视频详情 · douyin-video](https://onefeedapi.com/zh/apis/douyin/videos/get/?utm_source=github&utm_medium=referral&utm_campaign=onefeedapi-apify&utm_content=reference_zh)
- [快手视频搜索 · kuaishou-search](https://onefeedapi.com/zh/apis/kuaishou/videos/search/?utm_source=github&utm_medium=referral&utm_campaign=onefeedapi-apify&utm_content=reference_zh)
- [小红书用户资料 · rednote-profile](https://onefeedapi.com/zh/apis/xiaohongshu/users/get/?utm_source=github&utm_medium=referral&utm_campaign=onefeedapi-apify&utm_content=reference_zh)
- [TikTok 视频搜索 · tiktok-search](https://onefeedapi.com/zh/apis/tiktok/videos/search/?utm_source=github&utm_medium=referral&utm_campaign=onefeedapi-apify&utm_content=reference_zh)
- [微信公众号文章列表 · wechat-articles](https://onefeedapi.com/zh/apis/wechat_mp/accounts/articles/list/?utm_source=github&utm_medium=referral&utm_campaign=onefeedapi-apify&utm_content=reference_zh)
- [微信搜一搜视频号视频搜索 · wechat-channels](https://onefeedapi.com/zh/apis/wechat_channels/videos/search/?utm_source=github&utm_medium=referral&utm_campaign=onefeedapi-apify&utm_content=reference_zh)
- [微博实时搜索 · weibo-search](https://onefeedapi.com/zh/apis/weibo/posts/search/?utm_source=github&utm_medium=referral&utm_campaign=onefeedapi-apify&utm_content=reference_zh)
- [小红书笔记评论 · xiaohongshu-comments](https://onefeedapi.com/zh/apis/xiaohongshu/notes/comments/list/?utm_source=github&utm_medium=referral&utm_campaign=onefeedapi-apify&utm_content=reference_zh)
- [小红书笔记搜索 · xiaohongshu-search](https://onefeedapi.com/zh/apis/xiaohongshu/notes/search/?utm_source=github&utm_medium=referral&utm_campaign=onefeedapi-apify&utm_content=reference_zh)
- [YouTube 视频搜索 · youtube-search](https://onefeedapi.com/zh/apis/youtube/videos/search/?utm_source=github&utm_medium=referral&utm_campaign=onefeedapi-apify&utm_content=reference_zh)
- [知乎问题回答 · zhihu-answers](https://onefeedapi.com/zh/apis/zhihu/questions/answers/list/?utm_source=github&utm_medium=referral&utm_campaign=onefeedapi-apify&utm_content=reference_zh)

仅使用已授权的公开数据。样例中的记录是虚构的。实时请求可能计费，翻页前请查看单次费用并设置预算。 Apify 的计算和存储费用另计。

[免费注册并领取试用额度](https://onefeedapi.com/console/?utm_source=github&utm_medium=referral&utm_campaign=onefeedapi-apify&utm_content=guide_zh&capability=wechat.posts.search) · [查看定价](https://onefeedapi.com/zh/pricing/?utm_source=github&utm_medium=referral&utm_campaign=onefeedapi-apify&utm_content=guide_zh)

## Apify 账户结算

仅在商店定价页显示结果事件并开通后使用 `apify` 模式。小红书搜索、评论和公众号列表每个非空页 $0.03，抖音热榜每个非空页 $0.003，抖音视频链接每条 $0.0075。查询失败或空结果不收结果费。免费套餐每天共享 3 次首页体验，每次最多 20 条，仍计入 Apify 额度，受当日容量限制。相同查询在一分钟内可能复用数据，另开运行会重新计费。

使用个人 Key 时选择 `live`，沿用官网计费。默认 `preview` 只查官网定价，不代表 Apify 结果费。
