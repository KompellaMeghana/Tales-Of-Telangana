import re
import urllib.request
import urllib.parse
import json
import time

FALLBACKS = {
    "Temples": "https://images.unsplash.com/photo-1514222134-b57cdd8ce073?auto=format&fit=crop&q=80&w=600",
    "Heritage": "https://images.unsplash.com/photo-1524492412937-b28074a5d7da?auto=format&fit=crop&q=80&w=600",
    "Nature": "https://images.unsplash.com/photo-1506461883276-594a12b11b31?auto=format&fit=crop&q=80&w=600",
    "Food": "https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?auto=format&fit=crop&q=80&w=600",
    "Festivals": "https://images.unsplash.com/photo-1567604804636-3ceaafe31f79?auto=format&fit=crop&q=80&w=600",
    "Market": "https://images.unsplash.com/photo-1509042239860-f550ce710b93?auto=format&fit=crop&q=80&w=600",
}
DEFAULT_FALLBACK = "https://upload.wikimedia.org/wikipedia/commons/7/71/Charminar_Hyderabad_1.jpg"

def search_wikipedia_image(query):
    try:
        # Search for page
        search_url = "https://en.wikipedia.org/w/api.php?action=query&list=search&srsearch=" + urllib.parse.quote(query) + "&utf8=&format=json"
        req = urllib.request.Request(search_url, headers={'User-Agent': 'Mozilla/5.0'})
        with urllib.request.urlopen(req) as response:
            data = json.loads(response.read().decode())
        if not data.get("query", {}).get("search"):
            return None
            
        # Get image for first result
        pageid = data["query"]["search"][0]["pageid"]
        img_url = "https://en.wikipedia.org/w/api.php?action=query&prop=pageimages&piprop=original&pageids=" + str(pageid) + "&format=json"
        req = urllib.request.Request(img_url, headers={'User-Agent': 'Mozilla/5.0'})
        with urllib.request.urlopen(req) as response:
            img_data = json.loads(response.read().decode())
        
        pages = img_data.get("query", {}).get("pages", {})
        page = pages.get(str(pageid), {})
        return page.get("original", {}).get("source")
    except Exception as e:
        print(f"Error fetching {query}: {e}")
        return None

with open("src/data.ts", "r", encoding="utf-8") as f:
    content = f.read()

# We need to process blocks one by one inside PLACES array.
places_start = content.find("export const PLACES")
if places_start == -1:
    print("PLACES not found")
    exit(1)

# Find all blocks looking like { id: ..., name: ..., image: ... }
# We will use re.sub with a callback
def replacer(match):
    block = match.group(0)
    
    # Extract name
    name_match = re.search(r'name:\s*["\']([^"\']+)["\']', block)
    cat_match = re.search(r'category:\s*["\']([^"\']+)["\']', block)
    img_match = re.search(r'image:\s*["\']([^"\']+)["\']', block)
    
    if not name_match or not img_match:
        return block
        
    name = name_match.group(1)
    cat = cat_match.group(1) if cat_match else ""
    old_img = img_match.group(1)
    
    print(f"Processing: {name}")
    
    # Check if local image
    if old_img.startswith("/"):
        return block
        
    # Search Wikipedia
    new_img = search_wikipedia_image(name + " Telangana")
    if not new_img:
        new_img = search_wikipedia_image(name)
        
    # Fallback to category
    if not new_img:
        print(f" -> No Wikipedia image. Using category fallback.")
        new_img = FALLBACKS.get(cat, DEFAULT_FALLBACK)
        
    print(f" -> Result: {new_img}")
    time.sleep(0.1) # Small delay to respect rate limits
    
    # Replace in block
    new_block = re.sub(r'(image:\s*["\'])([^"\']+)(["\'])', r'\g<1>' + new_img + r'\g<3>', block)
    return new_block

# We split the string by "{" and "}" which is brittle, so let's match { ... } blocks loosely
# Since a place object in data.ts might have nested arrays (highlights: [...]), 
# let's be careful. A better way: match `id:` to the `},` 
# Actually, iterating by lines and keeping state is safer.

lines = content.split('\n')
in_place = False
current_name = None
current_cat = None

for i in range(len(lines)):
    if 'id:' in lines[i] and 'name:' in lines[i]:
        name_match = re.search(r'name:\s*["\']([^"\']+)["\']', lines[i])
        cat_match = re.search(r'category:\s*["\']([^"\']+)["\']', lines[i])
        if name_match:
            current_name = name_match.group(1)
        if cat_match:
            current_cat = cat_match.group(1)
            
    if 'image:' in lines[i] and current_name:
        old_img_match = re.search(r'image:\s*["\']([^"\']+)["\']', lines[i])
        if old_img_match:
            old_img = old_img_match.group(1)
            if not old_img.startswith("/"): # skip local fallback paths
                print(f"Processing {current_name}...")
                new_img = search_wikipedia_image(current_name + " Telangana")
                if not new_img:
                    new_img = search_wikipedia_image(current_name)
                if not new_img:
                    new_img = FALLBACKS.get(current_cat, DEFAULT_FALLBACK)
                print(f" -> {new_img}")
                
                lines[i] = re.sub(r'(image:\s*["\'])([^"\']+)(["\'])', r'\g<1>' + new_img + r'\g<3>', lines[i])
                time.sleep(0.1)
        
        # Reset for next block
        current_name = None
        current_cat = None

with open("src/data.ts", "w", encoding="utf-8") as f:
    f.write('\n'.join(lines))

print("Done updating images!")
