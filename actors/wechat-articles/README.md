# WeChat Official Account Articles

List public articles from one official account by its account ID.

## Preview without credentials

Run with {}. The Actor reads the OneFeedAPI public catalog and writes the price and parameter names to OUTPUT. Preview does not retrieve social content. Apify compute and storage may still cost money.

## Live run

Select live, supply your own restricted OneFeedAPI key in the encrypted field, a positive maxPrice in USD and a unique requestId. Required input: id (string). Use public data only. One run makes at most one live request, without automatic retries. Empty results and some errors may incur a charge. Review usage before retrying.

- **id** — Enter the public identifier as text, not a URL.
- **tab** — Select one of the supported values. Options: articles, videos, images
- **cursor** — For another page, keep the same filters and use the previous nextCursor with a new request ID.

Live rows go to the default dataset. OUTPUT contains a summary and nextCursor when available. Restrict access to the stored results.

## Usage limits

Live mode uses your existing OneFeedAPI account credits. The USD limit applies to the data request only. It does not cap Apify charges. This independent integration is maintained by OneFeedAPI.
