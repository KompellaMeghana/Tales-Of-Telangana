import re
import urllib.parse
import urllib.request
import json
import time

filepath = "src/data.ts"
with open(filepath, "r", encoding="utf-8") as f:
    lines = f.readlines()

MANUAL_OVERRIDES = {
    "Domakonda Fort": "https://upload.wikimedia.org/wikipedia/commons/e/ec/Domakonda_Fort.jpg",
    "Medak Fort": "https://upload.wikimedia.org/wikipedia/commons/9/92/Medak_Fort_by_Varsha_Bhargavi_Kondapalli_02.jpg",
    "Nagarjunakonda Island": "https://upload.wikimedia.org/wikipedia/commons/e/ec/Nagarjunakonda_Island_Museum_02.jpg",
    "Khammam Fort": "https://upload.wikimedia.org/wikipedia/commons/1/1d/Khammam_Fort_1.jpg",
    "Srisailam Temple": "https://upload.wikimedia.org/wikipedia/commons/d/da/Srisailam.jpg",
    "Kakatiya Musical Garden": "https://upload.wikimedia.org/wikipedia/commons/8/87/Kakatiya_Musical_Garden.jpg",
    "Kothagudem Tribal Art Village": "https://upload.wikimedia.org/wikipedia/commons/6/64/Tribal_art.jpg",
    "Kaleshwaram Temple": "https://upload.wikimedia.org/wikipedia/commons/b/bc/Kaleshwaram_Temple.jpg",
    "Siddheswara Temple": "https://upload.wikimedia.org/wikipedia/commons/7/7b/Siddheswara_Temple.jpg",
    "Siddheswara Temple Karimnagar": "https://upload.wikimedia.org/wikipedia/commons/7/7b/Siddheswara_Temple.jpg",
    "Vemulawada Temple": "https://upload.wikimedia.org/wikipedia/commons/9/98/Sri_Raja_Rajeshwara_Swamy_Temple_Vemulawada.jpg",
    "Mahadev Waterfalls": "https://images.unsplash.com/photo-1546830501-8378943fcf3e?auto=format&fit=crop&q=80&w=800", # beautiful waterfall
    "Kondapur Archaeological Site": "https://upload.wikimedia.org/wikipedia/commons/3/37/Excavation_site_kondapur.jpg",
    "Nagarjuna Sagar Viewpoint": "https://upload.wikimedia.org/wikipedia/commons/4/4b/Nagarjuna_Sagar_Dam_1.jpg",
    "Nagarjuna Lake": "https://upload.wikimedia.org/wikipedia/commons/4/4b/Nagarjuna_Sagar_Dam_1.jpg",
}

def search_wikimedia_commons(query):
    try:
        url = "https://en.wikipedia.org/w/api.php?action=query&list=search&srsearch=" + urllib.parse.quote(query) + "&utf8=&format=json"
        req = urllib.request.Request(url, headers={'User-Agent': 'TalesOfTelangana/1.0'})
        with urllib.request.urlopen(req) as response:
            data = json.loads(response.read().decode())
        if not data.get("query", {}).get("search"):
            return None
        pageid = data["query"]["search"][0]["pageid"]
        img_url = "https://en.wikipedia.org/w/api.php?action=query&prop=pageimages&piprop=original&pageids=" + str(pageid) + "&format=json"
        req = urllib.request.Request(img_url, headers={'User-Agent': 'TalesOfTelangana/1.0'})
        with urllib.request.urlopen(req) as response:
            img_data = json.loads(response.read().decode())
        pages = img_data.get("query", {}).get("pages", {})
        page = pages.get(str(pageid), {})
        return page.get("original", {}).get("source")
    except:
        return None

out_lines = []
seen_names = set()

in_place = False
current_name = None
place_buffer = []
skip_this_place = False

for line in lines:
    if 'id:' in line and 'name:' in line:
        in_place = True
        current_name_match = re.search(r'name:\s*["\']([^"\']+)["\']', line)
        if current_name_match:
            current_name = current_name_match.group(1).strip()
            
            if current_name in seen_names:
                skip_this_place = True
            else:
                seen_names.add(current_name)
    
    if in_place:
        if not skip_this_place:
            
            # Check if this line is the image line
            if 'image:' in line and current_name:
                
                # Default logic: do we have a manual override?
                if current_name in MANUAL_OVERRIDES:
                    new_img = MANUAL_OVERRIDES[current_name]
                    line = re.sub(r'(image:\s*["\'])([^"\']+)(["\'])', r'\g<1>' + new_img + r'\g<3>', line)
                else:
                    # check if current image is an unsplash fallback we want to fix (because it might be Taj Mahal or random)
                    # We will re-search carefully or leave it if it's already a good wikimedia link
                    old_img_match = re.search(r'image:\s*["\']([^"\']+)["\']', line)
                    if old_img_match:
                        old_img = old_img_match.group(1)
                        if "unsplash.com" in old_img and "photo-1524492412937" in old_img: # Taj mahal
                            print(f"Fixing Taj Mahal at {current_name}")
                            found = search_wikimedia_commons(current_name)
                            if found:
                                line = re.sub(r'(image:\s*["\'])([^"\']+)(["\'])', r'\g<1>' + found + r'\g<3>', line)
                        elif "unsplash.com" in old_img and "photo-1506461883276" in old_img: # random nature
                            found = search_wikimedia_commons(current_name)
                            if found:
                                line = re.sub(r'(image:\s*["\'])([^"\']+)(["\'])', r'\g<1>' + found + r'\g<3>', line)
                    
            place_buffer.append(line)
            
            # End of place block? Check if it matches typical end (},)
            # data.ts usually ends a place with "  }," or "},"
            if line.strip() == "}," or line.strip() == "}":
                in_place = False
                current_name = None
                out_lines.extend(place_buffer)
                place_buffer = []
        else:
            # We are skipping this duplicate place
            if line.strip() == "}," or line.strip() == "}":
                in_place = False
                current_name = None
                skip_this_place = False
                place_buffer = []
    else:
        # Not inside a place, just copy directly.
        out_lines.append(line)

with open(filepath, "w", encoding="utf-8") as f:
    f.writelines(out_lines)

print(f"Deduped and fixed! Total unique places: {len(seen_names)}")
