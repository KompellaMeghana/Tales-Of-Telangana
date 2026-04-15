import re
import urllib.request
import ssl
import random

def assign_district_images():
    with open('src/hotelsData.ts', 'r', encoding='utf-8') as f:
        content = f.read()

    # Pre-verified high-quality professional Unsplash IDs for hotels, mapped to vibes
    
    # "Hyderabad" -> Modern Luxury, Corporate, High-rise, Palace
    hyderabad_ids = [
        "1566073771259-6a8506099945", # Luxury exterior/pool
        "1590490360182-c33d57733427", # Premium room
        "1551882547-ff40c63fe5fa", # Modern lounge
        "1542314831-c6a4d27ba6f1"  # Luxury
    ]
    
    # Resorts / Nature / Spas (Ranga Reddy, Medchal, Sangareddy)
    resort_ids = [
        "1571003123894-1f0594d2b5d9", # Resort/Spa
        "1582719508461-905c673771fd"  # Modern Suite / Nature
    ]
    
    # Heritage / Vintage / City / Traditional (Warangal, Nizambad, Khammam, Karimnagar)
    heritage_ids = [
        "1499955085172-a10409463c6b", # Heritage/Vintage
        "1522798514-97ceb8c4f1c8"  # Decent room
    ]
    
    # Pilgrimage / Budgets / Lake edge (Nirmal, Bhadrachalam, Mulugu, Nalgonda)
    simple_nature_ids = [
        # To avoid 404s, let's reuse heritage / comfortable rooms
        "1499955085172-a10409463c6b", 
        "1522798514-97ceb8c4f1c8"
    ]

    ctx = ssl.create_default_context()
    ctx.check_hostname = False
    ctx.verify_mode = ssl.CERT_NONE

    def get_valid_urls(ids):
        valid = []
        for rid in ids:
            url = f"https://images.unsplash.com/photo-{rid}?auto=format&fit=crop&q=80&w=800"
            try:
                req = urllib.request.Request(url, headers={'User-Agent': 'Mozilla/5.0'})
                res = urllib.request.urlopen(req, context=ctx, timeout=5)
                if res.getcode() == 200:
                    valid.append(url)
            except Exception:
                pass
        return valid

    print("Verifying URLs...")
    hyd_urls = get_valid_urls(hyderabad_ids)
    res_urls = get_valid_urls(resort_ids)
    her_urls = get_valid_urls(heritage_ids)
    sim_urls = get_valid_urls(simple_nature_ids)
    
    # Fallback just in case
    all_valid = hyd_urls + res_urls + her_urls + sim_urls
    
    # Function to replace hotel object
    # We will match the entire hotel object string, extract district, assign image
    pattern = r'({\s*id:\s*"[^"]+",\s*name:\s*"[^"]+",\s*district:\s*"([^"]+)",[\s\S]*?image: )"[^"]+"'
    
    def replacer(match):
        preceding_text = match.group(1)
        district = match.group(2)
        
        d = district.lower()
        if "hyderabad" in d:
            pool = hyd_urls
        elif any(x in d for x in ["ranga reddy", "medchal", "sangareddy"]):
            pool = res_urls
        elif any(x in d for x in ["warangal", "khammam", "nizamabad", "karimnagar"]):
            pool = her_urls
        else:
            # Nirmal, Mulugu, Nalgonda, Bhadradri etc
            pool = sim_urls
            
        if not pool:
            pool = all_valid
            
        return preceding_text + f'"{random.choice(pool)}"'

    random.seed(42)
    new_content = re.sub(pattern, replacer, content)

    with open('src/hotelsData.ts', 'w', encoding='utf-8') as f:
        f.write(new_content)
        
    print("District-based image mapping complete.")

if __name__ == "__main__":
    assign_district_images()
