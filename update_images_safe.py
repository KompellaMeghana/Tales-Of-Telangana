import re
import urllib.request
import random

def fix_images():
    with open('src/hotelsData.ts', 'r', encoding='utf-8') as f:
        data = f.read()

    # Extract all current unique image URLs
    current_images = list(set(re.findall(r'image:\s*[\'"](.*?)[\'"]', data)))
    
    working_images = []
    
    # Let's add some super reliable ones just in case
    reliable_ids = [
        "1566073771259-6a8506099945",
        "1542314831-c6a4d27ba6f1",
        "1571003123894-1f0594d2b5d9",
        "1499955085172-a10409463c6b",
        "1582719508461-905c673771fd"
    ]
    for rid in reliable_ids:
        working_images.append(f"https://images.unsplash.com/photo-{rid}?auto=format&fit=crop&q=80&w=800")

    # verify the current ones too
    import ssl
    ctx = ssl.create_default_context()
    ctx.check_hostname = False
    ctx.verify_mode = ssl.CERT_NONE
    
    for img in current_images:
        try:
            req = urllib.request.Request(img, headers={'User-Agent': 'Mozilla/5.0'})
            res = urllib.request.urlopen(req, context=ctx, timeout=3)
            if res.getcode() == 200:
                working_images.append(img)
        except Exception:
            pass
            
    working_images = list(set(working_images))
    print(f"Found {len(working_images)} working images. Replacing...")

    random.seed(123)
    # Give it a shuffle
    random.shuffle(working_images)

    def replacer(match):
        img_url = match.group(1)
        if img_url in working_images:
            return f'image: "{img_url}"'
        else:
            good_img = random.choice(working_images)
            return f'image: "{good_img}"'

    new_data = re.sub(r'image:\s*[\'"](.*?)[\'"]', replacer, data)
    
    with open('src/hotelsData.ts', 'w', encoding='utf-8') as f:
        f.write(new_data)
        
    print("Done safely updating images.")

if __name__ == "__main__":
    fix_images()
