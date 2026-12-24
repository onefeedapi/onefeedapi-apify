# Kuaishou Video Search

Search public Kuaishou videos by keyword, publication window and duration.

## Preview without credentials

Run with {}. The Actor reads the OneFeedAPI public catalog and writes the price and parameter names to OUTPUT. Preview does not retrieve social content. Apify compute and storage may still cost money.

## Live run

Select live, supply your own restricted OneFeedAPI key in the encrypted field, a positive maxPrice in USD and a unique requestId. Required input: query (string). Use public data only. One run makes at most one live request, without automatic retries. Successful empty pages may use credits. Failed requests are free. Review usage before retrying.

- **query** — A keyword or short phrase to search for.
- **sort** — Select one of the supported values. Options: relevance, latest, popular
- **published_within** — Select one of the supported values. Options: day, week, month
- **duration** — Select one of the supported values. Options: under_1_min, 1_to_5_min, over_5_min
- **cursor** — For another page, keep the same filters and use the previous nextCursor with a new request ID.

Live rows go to the default dataset. OUTPUT contains a summary and nextCursor when available. Restrict access to the stored results.

## Usage limits

Live mode uses your existing OneFeedAPI account credits. The USD limit applies to the data request only. It does not cap Apify charges. This independent integration is maintained by OneFeedAPI.
