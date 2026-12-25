# WeChat Article Reader

Read one public mp.weixin.qq.com article. Retain the source URL and publication date when building an internal reading list.

## Preview first

Run with {} for current pricing in OUTPUT. This reads the public catalog only. Apify compute and storage may have separate fees.

## Fetch once

In the Input form, choose live, enter your own restricted [OneFeedAPI key](https://onefeedapi.com/en/console/), a positive USD maxPrice and a fresh requestId of 16–64 letters, numbers or hyphens. Supply url as text. [Field guide and fees](https://onefeedapi.com/apis/wechat_mp/articles/get/).

Example public parameters (replace with your own authorized input)

    {"url":"https://mp.weixin.qq.com/s/EXAMPLE"}

Use the Dataset for CSV or JSON. Review the OUTPUT record for billing and status. No retries. Failed requests are free, but successful empty pages may cost credits. Check usage after a timeout before starting again. Do not share private run storage.
