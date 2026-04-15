import re
import urllib.request
import ssl
import random

def fix_images_perfect():
    with open('src/hotelsData.ts', 'r', encoding='utf-8') as f:
        data = f.read()

    # Extremely standard unsplash ids that never die
    safe_ids = [
        "1566073771259-6a8506099945",
        "1542314831-c6a4d27ba6f1",
        "1571003123894-1f0594d2b5d9",
        "1499955085172-a10409463c6b",
        "1582719508461-905c673771fd",
        "1551882547-ff40c63fe5fa",
        "1522798514-97ceb8c4f1c8",
        "1590490360182-c33d57733427"
    ]
    
    verified_images = []
    
    ctx = ssl.create_default_context()
    ctx.check_hostname = False
    ctx.verify_mode = ssl.CERT_NONE
    
    for rid in safe_ids:
        url = f"https://images.unsplash.com/photo-{rid}?auto=format&fit=crop&q=80&w=800"
        try:
            req = urllib.request.Request(url, headers={'User-Agent': 'Mozilla/5.0'})
            res = urllib.request.urlopen(req, context=ctx, timeout=5)
            if res.getcode() == 200:
                verified_images.append(url)
        except Exception as e:
            pass
            
    print("Verified count:", len(verified_images))
    
    # Just to be 100% sure we don't have random characters breaking regex
    def replacer(match):
        return f'image: "{random.choice(verified_images)}"'

    new_data = re.sub(r'image:\s*[\'"](.*?)[\'"]', replacer, data)
    
    with open('src/hotelsData.ts', 'w', encoding='utf-8') as f:
        f.write(new_data)
        
    print("Fixed perfectly.")

if __name__ == "__main__":
    fix_images_perfect()
