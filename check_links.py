import re
import urllib.request
import concurrent.futures
import json
import time

filepath = "src/data.ts"
with open(filepath, "r", encoding="utf-8") as f:
    text = f.read()

# Find all places
pattern = r"id:\s*['\"]([^'\"]+)['\"].*?name:\s*['\"]([^'\"]+)['\"].*?image:\s*['\"]([^'\"]+)['\"]"
matches = re.finditer(pattern, text, re.DOTALL | re.IGNORECASE)

places = []
for m in matches:
    places.append({
        "id": m.group(1),
        "name": m.group(2).replace('\n', ' ').strip(),
        "image": m.group(3)
    })

print(f"Total places found: {len(places)}")

broken = []

def check_url(place):
    url = place["image"]
    # Handle the Unsplash fallback url if it's there
    if url.startswith("/"):
        # Local image, assume working for now
        return None
        
    try:
        req = urllib.request.Request(url, method="HEAD", headers={'User-Agent': 'Mozilla/5.0'})
        with urllib.request.urlopen(req, timeout=5) as response:
            if response.status >= 400:
                broken.append(place)
                return place
    except urllib.error.HTTPError as e:
        broken.append(place)
        return place
    except Exception as e:
        broken.append(place)
        return place
    return None

print("Checking URLs...")
with concurrent.futures.ThreadPoolExecutor(max_workers=20) as executor:
    executor.map(check_url, places)

print(f"Found {len(broken)} broken images.")
with open("broken_images.json", "w", encoding="utf-8") as f:
    json.dump(broken, f, indent=2)
