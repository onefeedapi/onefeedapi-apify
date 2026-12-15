# Xiaohongshu Comment Export

Export a page of top-level public comments by note ID.

## Preview without credentials

Run with {}. The Actor reads the OneFeedAPI public catalog and writes the price and parameter names to OUTPUT. Preview does not retrieve social content. Apify compute and storage may still cost money.

## Live run

Select live, supply your own restricted OneFeedAPI key in the encrypted field, a positive maxPrice in USD and a unique requestId. Required input: id (string). Use public data only. One run makes at most one live request, without automatic retries. Empty results and some errors may incur a charge. Review usage before retrying.

- **id** — Enter the public identifier as text, not a URL.
- **sort** — Select one of the supported values. Options: latest, popular
- **cursor** — For another page, keep the same filters and use the previous nextCursor with a new request ID.

Live rows go to the default dataset. OUTPUT contains a summary and nextCursor when available. Restrict access to the stored results.

[Endpoint documentation](https://onefeedapi.com/apis/xiaohongshu/notes/comments/list/) · [Pricing](https://onefeedapi.com/pricing/) · support@onefeedapi.com
