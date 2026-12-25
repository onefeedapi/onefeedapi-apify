# WeChat Channels Transcript

Transcribe a public weixin.qq.com/sph/ video. A duration check precedes transcription. Review the total cap and available balance before starting.

## Preview first

Run with {} for current pricing in OUTPUT. This reads the public catalog only. Apify compute and storage may have separate fees.

## Fetch once

In the Input form, choose live, enter your own restricted [OneFeedAPI key](https://onefeedapi.com/en/console/), a positive USD maxPrice and a fresh requestId of 16–64 letters, numbers or hyphens. Supply url as text. [Field guide and fees](https://onefeedapi.com/apis/wechat_channels/videos/transcript/get/).

Example public parameters (replace with your own authorized input)

    {"url":"https://weixin.qq.com/sph/EXAMPLE"}

Use the Dataset for CSV or JSON. Review the OUTPUT record for billing and status. No retries. Failed requests are free, but successful empty pages may cost credits. Check usage after a timeout before starting again. Do not share private run storage.

If processing, open the private key-value store record JOB. After retryAfterSeconds, enter only its job in place of url with the same key and a fresh requestId. Never resubmit the URL to poll. Protect the JOB record and delete it after retrieval. Do not publish a run or its storage.
