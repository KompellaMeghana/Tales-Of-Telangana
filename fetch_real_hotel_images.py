import json
import urllib.request
import urllib.parse
import re
import ssl

def fetch_wiki_image(search_term):
    ctx = ssl.create_default_context()
    ctx.check_hostname = False
    ctx.verify_mode = ssl.CERT_NONE
    
    # 1. Search for the relevant Wikipedia article
    search_url = f"https://en.wikipedia.org/w/api.php?action=query&list=search&srsearch={urllib.parse.quote(search_term)}&utf8=&format=json"
    try:
        req = urllib.request.Request(search_url, headers={'User-Agent': 'TalesOfTelangana/1.0'})
        res = urllib.request.urlopen(req, context=ctx).read()
        data = json.loads(res)
        results = data.get('query', {}).get('search', [])
        if not results:
            return None
        title = results[0]['title']
        
        # 2. Get the main image of the article
        img_url = f"https://en.wikipedia.org/w/api.php?action=query&titles={urllib.parse.quote(title)}&prop=pageimages&format=json&pithumbsize=800"
        req = urllib.request.Request(img_url, headers={'User-Agent': 'TalesOfTelangana/1.0'})
        res = urllib.request.urlopen(req, context=ctx).read()
        data = json.loads(res)
        pages = data.get('query', {}).get('pages', {})
        for page_id in pages:
            if 'thumbnail' in pages[page_id]:
                return pages[page_id]['thumbnail']['source']
        return None
    except Exception as e:
        print(f"Error fetching {search_term}: {e}")
        return None

def update_hotels():
    with open('src/hotelsData.ts', 'r', encoding='utf-8') as f:
        content = f.read()
        
    # Extract hotel names and districts
    hotels = re.findall(r'name:\s*"([^"]+)",\s*district:\s*"([^"]+)"', content)
    
    # Let's map real images! We'll do this for the top hotels, and fallback to district images for others.
    image_mappings = {}
    print(f"Fetching images for {len(hotels)} hotels...")
    count = 0
    for name, district in hotels:
        count += 1
        print(f"{count}/{len(hotels)} Fetching {name}...")
        
        # Try finding the specific hotel
        img = fetch_wiki_image(f"{name} {district} hotel")
        if not img:
            # Fallback to district image
            img = fetch_wiki_image(f"{district} Telangana tourism")
        
        if img:
            image_mappings[name] = img
            
    # Now replace the images in the file
    def replacer(match):
        preceding = match.group(1)
        name = match.group(2)
        if name in image_mappings:
            return preceding + f'"{image_mappings[name]}"'
        return match.group(0) # leave existing if none found

    pattern = r'({\s*id:\s*"[^"]+",\s*name:\s*"([^"]+)",[\s\S]*?image:\s*)"[^"]+"'
    new_content = re.sub(pattern, replacer, content)
    
    with open('src/hotelsData.ts', 'w', encoding='utf-8') as f:
        f.write(new_content)
        
    print("Done applying real Wikipedia images.")

if __name__ == "__main__":
    update_hotels()
