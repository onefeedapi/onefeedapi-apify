# Ten social research Actors

These are source packages. Store availability varies. Import a Git source into Apify using the branch and subdirectory below. Preview checks the catalog. Live mode uses your own OneFeedAPI credentials.

## [RedNote Note Details](actors/rednote-note-details/README.md)

Inspect a Xiaohongshu post by its 24-character note ID. Keep missing counts blank when comparing engagement.

    https://github.com/onefeedapi/onefeedapi-apify.git#main:actors/rednote-note-details

## [RedNote Creator Analytics](actors/rednote-creator-analytics/README.md)

Compare organic and sponsored Xiaohongshu performance. Use a PGY creator ID and keep the same window across creators.

    https://github.com/onefeedapi/onefeedapi-apify.git#main:actors/rednote-creator-analytics

## [Douyin Video Search](actors/douyin-video-search/README.md)

Find clips on Douyin, the Chinese counterpart to TikTok. Try 骑行 for cycling and keep the publication window fixed.

    https://github.com/onefeedapi/onefeedapi-apify.git#main:actors/douyin-video-search

## [Douyin Account Analytics](actors/douyin-account-analytics/README.md)

Measure engagement across one page of public clips by Douyin creator ID. The summary uses only clips with positive views and reported comments.

    https://github.com/onefeedapi/onefeedapi-apify.git#main:actors/douyin-account-analytics

## [Douyin Video Comments](actors/douyin-comments/README.md)

Export public top-level comments for a Douyin video ID. Use comment IDs to avoid counting pinned comments twice.

    https://github.com/onefeedapi/onefeedapi-apify.git#main:actors/douyin-comments

## [Douyin Video Transcript](actors/douyin-video-transcript/README.md)

Transcribe a public Douyin video URL. Keep the returned timestamps for subtitle review and check names against the original audio.

    https://github.com/onefeedapi/onefeedapi-apify.git#main:actors/douyin-video-transcript

## [WeChat Article Search](actors/wechat-article-search/README.md)

Find WeChat Official Account coverage of a topic. Try 咖啡节 for coffee festivals. Search results are article references, not full texts.

    https://github.com/onefeedapi/onefeedapi-apify.git#main:actors/wechat-article-search

## [WeChat Article Reader](actors/wechat-article-reader/README.md)

Read one public mp.weixin.qq.com article. Retain the source URL and publication date when building an internal reading list.

    https://github.com/onefeedapi/onefeedapi-apify.git#main:actors/wechat-article-reader

## [WeChat Channels Video Search](actors/wechat-channels/README.md)

Search public WeChat Channels videos by keyword. Try 短剧 and compare recent releases with popular clips.

    https://github.com/onefeedapi/onefeedapi-apify.git#main:actors/wechat-channels

## [WeChat Channels Transcript](actors/wechat-channels-transcript/README.md)

Transcribe a public weixin.qq.com/sph/ video. A duration check precedes transcription. Review the total cap and available balance before starting.

    https://github.com/onefeedapi/onefeedapi-apify.git#main:actors/wechat-channels-transcript
