"""Compare listing flags with public Store search. Never starts a run."""
import json
import time
from http.client import HTTPException
from urllib.request import urlopen

def get(path):
    for attempt in range(3):
        try:
            with urlopen('https://api.apify.com/v2/'+path, timeout=15) as response:
                return json.load(response)['data']
        except (OSError, HTTPException):
            if attempt == 2:
                raise
            time.sleep(2 ** attempt)

def check(fetch=get):
    results=fetch('store?search=onefeedapi&limit=100')
    found={row['id'] for row in results['items']}
    inclusive=fetch('store?search=onefeedapi&limit=100&includeUnrunnableActors=true')
    all_found={row['id'] for row in inclusive['items']}
    print('Actor | Public | Listed | Default search | Including filtered Actors')
    for slug in ('xiaohongshu-note-search','xiaohongshu-comment-export','douyin-trends',
                 'douyin-video-media-links','wechat-official-account-articles'):
        actor=fetch('acts/onefeedapi~'+slug)
        print(slug,actor['isPublic'],actor['isListed'],actor['id'] in found,actor['id'] in all_found,sep=' | ')

if __name__=='__main__':
    check()
