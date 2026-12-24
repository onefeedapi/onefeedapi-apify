# Xiaohongshu Note Search

Search public notes by keyword and filter by post type, recency or engagement.

## Preview without credentials

Run with `{}`. Dataset contains one `price_preview` row. Its `apifyResultUSD` is the event rate for a future purchase. Filter out preview rows before importing content. The Actor reads the OneFeedAPI public catalog and writes the price and parameter names to OUTPUT. Preview does not retrieve social content. Apify compute and storage may still cost money.

## Apify billing

Pay with Apify credits without a OneFeedAPI key. Choose **apify**, enter **query**, and leave the three live billing fields empty. One successful non-empty page costs **$0.03**. No result fee on empty or failed lookups. A run fetches at most one page. A new run is a separate purchase, even for a repeated query.

Free Apify accounts can request up to three samples per day across these five tools, subject to shared capacity. Samples contain at most 20 first-page rows without a cursor. The same event price applies even to a single row. Apify credits are used. Limits reset at midnight UTC+8. Identical first-page queries by the same account may reuse data for up to one minute.

选择 apify，无需填写 OneFeedAPI Key。每次成功返回非空页收取 $0.03，空结果和查询失败不收结果费。自带 Key 请使用 live 模式。

Apify mode sends query parameters, account and run identifiers and plan status to OneFeedAPI for fulfillment and quota checks. Only use public content you are authorized to access.

## Live run

Select live, supply your own restricted OneFeedAPI key in the encrypted field, a positive maxPrice in USD and a unique requestId. Required input: query (string). Use public data only. One run makes at most one live request, without automatic retries. Successful empty pages may use credits. Failed requests are free. Review usage before retrying.

- **query** — A keyword or short phrase to search for.
- **sort** — Select one of the supported values. Options: relevance, latest, popular, most_comments, most_favorites
- **type** — Select one of the supported values. Options: video, image
- **published_within** — Select one of the supported values. Options: day, week, half_year
- **cursor** — For another page, keep the same filters and use the previous nextCursor with a new request ID.

Live rows go to the default dataset. OUTPUT contains a summary and nextCursor when available. Restrict access to the stored results.

## Usage limits

Live mode uses your existing OneFeedAPI account credits. The USD limit applies to the data request only. It does not cap Apify charges. This independent integration is maintained by OneFeedAPI.

[API reference · xiaohongshu.notes.search](https://onefeedapi.com/apis/xiaohongshu/notes/search/)
