import urllib.request
import re
import json

def search_unsplash(query):
    url = f"https://unsplash.com/s/photos/{query}"
    req = urllib.request.Request(url, headers={'User-Agent': 'Mozilla/5.0'})
    try:
        html = urllib.request.urlopen(req).read().decode('utf-8')
        # Find all photo ids: <a itemprop="contentUrl" href="/photos/xxxxxxx"
        matches = re.findall(r'href="/photos/([^/"]+)"', html)
        # Filter for typical IDs
        ids = [m for m in matches if '-' in m and len(m) > 10]
        # De-duplicate
        return list(dict.fromkeys(ids))
    except Exception as e:
        print("Error scraping:", e)
        return []

hyderabad = search_unsplash('hyderabad-hotel')
palace = search_unsplash('indian-palace')
resort = search_unsplash('india-resort')

print("Hyderbad IDs:", hyderabad[:5])
print("Palace IDs:", palace[:5])
print("Resort IDs:", resort[:5])

