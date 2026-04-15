import re
import random

def fix_all_images():
    with open('src/hotelsData.ts', 'r', encoding='utf-8') as f:
        data = f.read()

    # The most professional, diverse, and well-curated Unsplash hotel/resort image IDs
    # Includes city hotels, luxury resorts, heritage-looking interiors, etc.
    hotel_image_ids = [
        "1566073771259-6a8506099945", # Resort exterior
        "1542314831-c6a4d27ba6f1", # Palm trees resort
        "1590490360182-c33d57733427", # Modern luxury bedroom
        "1551882547-ff40c63fe5fa", # Boutique hotel room
        "1522798514-97ceb8c4f1c8", # Classic vintage room
        "1571003123894-1f0594d2b5d9", # Resort pathway pool
        "1582719508461-905c673771fd", # Luxury bathroom / tub
        "1611892440504-42a792e24d32", # Elegant bedroom dark theme
        "1618773928121-c32242e63f39", # High-end modern suite
        "1541971875076-8f970d573be6", # Premium lounge/interior
        "1520250497591-112f2f40a3f4", # Grand lobby/resort interior
        "1505691938895-1758d7bef511", # Simple classic hotel
        "1564501049412-61c2a3083791", # Standard business hotel room
        "1600596542815-ffad4c1539a9", # Palace/Mansion architecture
        "1512918728675-ed2a9ce1901a", # Night architectural view of hotel
        "1510798831971-6d1ebafbc2af", # Luxury lighting suite
        "1501117716987-c8c394bb29df", # Premium hotel facade
        "1535827841776-24afc1e255ac", # Grand bed / hotel interior
        "1596394516093-501ba68a0a4c", # Resort vibes / tropical
        "1445991681273-d14f4dc238a7", # City hotel modern facade
        "1629140727571-9b5c6f6267b4", # Exotic resort / bamboo / luxury
        "1615460549969-36fa19521a4f", # White luxury bed / urban
        "1594563703937-edab1b818f97", # Another clean modern bedroom
        "1616486029517-56e6d1c79eec", # Cozy hotel room
        "1586611292717-f8284d6cd808", # City business hotel room
        "1595526114035-0d45ed16cfbf", # Classic dark wood hotel room
        "1560347876-aeef00ee58a4",    # Warm lighted room
        "1574680096145-d05b474e2155", # Contemporary city hotel
        "1606046604972-77cc76aee944", # Modern building exterior
        "1550581190-9c1c48d21d6c",    # Relaxing luxury room
        "1521783970155-3a8bf8238ba4", # Traditional touches architecture
    ]

    urls = [f"https://images.unsplash.com/photo-{img}?auto=format&fit=crop&q=80&w=800" for img in hotel_image_ids]

    # Verify they don't 404
    import urllib.request
    import ssl
    ctx = ssl.create_default_context()
    ctx.check_hostname = False
    ctx.verify_mode = ssl.CERT_NONE
    
    valid_urls = []
    print("Verifying the curated URL pool...")
    for url in urls:
        try:
            req = urllib.request.Request(url, headers={'User-Agent': 'Mozilla/5.0'})
            res = urllib.request.urlopen(req, context=ctx, timeout=3)
            if res.getcode() == 200:
                valid_urls.append(url)
        except Exception:
            pass

    print(f"Verified {len(valid_urls)} out of {len(urls)}.")

    # Shuffle for even distribution across the 91 items
    random.seed(999)
    random.shuffle(valid_urls)

    def replacer(match):
        img_url = valid_urls.pop(0)
        valid_urls.append(img_url) # Rotate to end perfectly
        return f'image: "{img_url}"'

    new_data = re.sub(r'image:\s*".*?"', replacer, data)
    
    with open('src/hotelsData.ts', 'w', encoding='utf-8') as f:
        f.write(new_data)
        
    print("Done rewriting all hotel images with curated premium list.")

if __name__ == "__main__":
    fix_all_images()
