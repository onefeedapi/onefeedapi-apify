# Douyin Account Analytics

Measure engagement across one page of public clips by Douyin creator ID. The summary uses only clips with positive views and reported comments.

## Preview first

Run with {} for current pricing in OUTPUT. This reads the public catalog only. Apify compute and storage may have separate fees.

## Fetch once

In the Input form, choose live, enter your own restricted [OneFeedAPI key](https://onefeedapi.com/en/console/), a positive USD maxPrice and a fresh requestId of 16–64 letters, numbers or hyphens. Supply id as text. [Field guide and fees](https://onefeedapi.com/apis/douyin/users/videos/list/).

Example public parameters (replace with your own authorized input)

    {"id":"YOUR_PUBLIC_ID"}

Use the Dataset for CSV or JSON. Review the OUTPUT record for billing and status. No retries. Failed requests are free, but successful empty pages may cost credits. Check usage after a timeout before starting again. Do not share private run storage.

For the next page copy nextCursor to cursor, keep the filters and use a new requestId. Stop on a missing or repeated cursor.
