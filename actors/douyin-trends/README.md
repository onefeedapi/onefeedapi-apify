# Douyin Trends

Read a Douyin ranking such as hot searches, rising topics or music.

## Preview without credentials

Run with {}. The Actor reads the OneFeedAPI public catalog and writes the price and parameter names to OUTPUT. Preview does not retrieve social content. Apify compute and storage may still cost money.

## Live run

Select live, supply your own restricted OneFeedAPI key in the encrypted field, a positive maxPrice in USD and a unique requestId. Use public data only. One run makes at most one live request, without automatic retries. Empty results and some errors may incur a charge. Review usage before retrying.

- **board** — Select one of the supported values. Options: hot_search, rising, topics, searches, music

Live rows go to the default dataset. OUTPUT contains a summary and nextCursor when available. Restrict access to the stored results.

## Usage limits

Live mode uses your existing OneFeedAPI account credits. The USD limit applies to the data request only. It does not cap Apify charges. This independent integration is maintained by OneFeedAPI.
