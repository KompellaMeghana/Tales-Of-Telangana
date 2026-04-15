import re
import random

def fix_images():
    with open('src/hotelsData.ts', 'r', encoding='utf-8') as f:
        data = f.read()
        
    hotel_images = [
        "https://images.unsplash.com/photo-1542314831-c6a4d27ba6f1?auto=format&fit=crop&q=80&w=800",
        "https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&q=80&w=800",
        "https://images.unsplash.com/photo-1522798514-97ceb8c4f1c8?auto=format&fit=crop&q=80&w=800",
        "https://images.unsplash.com/photo-1590490360182-c33d57733427?auto=format&fit=crop&q=80&w=800",
        "https://images.unsplash.com/photo-1551882547-ff40c63fe5fa?auto=format&fit=crop&q=80&w=800",
        "https://images.unsplash.com/photo-1571003123894-1f0594d2b5d9?auto=format&fit=crop&q=80&w=800",
        "https://images.unsplash.com/photo-1582719508461-905c673771fd?auto=format&fit=crop&q=80&w=800",
        "https://images.unsplash.com/photo-1499955085172-a10409463c6b?auto=format&fit=crop&q=80&w=800",
        "https://images.unsplash.com/photo-1517840901100-8179e982acb7?auto=format&fit=crop&q=80&w=800",
        "https://images.unsplash.com/photo-1455587734955-081b22074882?auto=format&fit=crop&q=80&w=800",
        "https://images.unsplash.com/photo-1584132967334-10e028bd69f7?auto=format&fit=crop&q=80&w=800",
        "https://images.unsplash.com/photo-1535827841776-24afc1e255ac?auto=format&fit=crop&q=80&w=800",
        "https://images.unsplash.com/photo-1505691938895-1758d7bef511?auto=format&fit=crop&q=80&w=800",
        "https://images.unsplash.com/photo-1564501049412-61c2a3083791?auto=format&fit=crop&q=80&w=800",
        "https://images.unsplash.com/photo-1596394516093-501ba68a0a4c?auto=format&fit=crop&q=80&w=800",
        "https://images.unsplash.com/photo-1578683010236-d716f9a3f461?auto=format&fit=crop&q=80&w=800",
        "https://images.unsplash.com/photo-1611892440504-42a792e24d32?auto=format&fit=crop&q=80&w=800",
        "https://images.unsplash.com/photo-1618773928121-c32242e63f39?auto=format&fit=crop&q=80&w=800",
        "https://images.unsplash.com/photo-1541971875076-8f970d573be6?auto=format&fit=crop&q=80&w=800",
        "https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?auto=format&fit=crop&q=80&w=800",
        "https://images.unsplash.com/photo-1582647509711-c8abeffceefa?auto=format&fit=crop&q=80&w=800",
        "https://images.unsplash.com/photo-1631049307264-da0ec9d70304?auto=format&fit=crop&q=80&w=800",
        "https://images.unsplash.com/photo-1566665797739-1674de7a421a?auto=format&fit=crop&q=80&w=800",
        "https://images.unsplash.com/photo-1598928506311-c55dd10eb522?auto=format&fit=crop&q=80&w=800",
        "https://images.unsplash.com/photo-1573047330191-fb342b1be381?auto=format&fit=crop&q=80&w=800",
        "https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?auto=format&fit=crop&q=80&w=800",
        "https://images.unsplash.com/photo-1501117716987-c8c394bb29df?auto=format&fit=crop&q=80&w=800",
        "https://images.unsplash.com/photo-1605538108513-1b9134baf57f?auto=format&fit=crop&q=80&w=800",
        "https://images.unsplash.com/photo-1534438327276-14e5300c3a48?auto=format&fit=crop&q=80&w=800",
        "https://images.unsplash.com/photo-1445991681273-d14f4dc238a7?auto=format&fit=crop&q=80&w=800",
        "https://images.unsplash.com/photo-1551882547-ff40c63fe5fa?auto=format&fit=crop&q=80&w=800",
        "https://images.unsplash.com/photo-1571003123894-1f0594d2b5d9?auto=format&fit=crop&q=80&w=800",
        "https://images.unsplash.com/photo-1629140727571-9b5c6f6267b4?auto=format&fit=crop&q=80&w=800",
        "https://images.unsplash.com/photo-1615460549969-36fa19521a4f?auto=format&fit=crop&q=80&w=800",
        "https://images.unsplash.com/photo-1594563703937-edab1b818f97?auto=format&fit=crop&q=80&w=800",
        "https://images.unsplash.com/photo-1616486029517-56e6d1c79eec?auto=format&fit=crop&q=80&w=800",
        "https://images.unsplash.com/photo-1616486544062-0e24107b5e4c?auto=format&fit=crop&q=80&w=800",
    ]
    
    # Shuffle the images so it's fresh
    random.seed(42)
    random.shuffle(hotel_images)

    # We will replace all `image: "url"` with one of the varied hotel images
    def replacer(match):
        img = hotel_images.pop(0)  # Use first
        hotel_images.append(img)   # Recycle back to end
        return f'image: "{img}"'

    new_data = re.sub(r'image:\s*".*?"', replacer, data)
    
    with open('src/hotelsData.ts', 'w', encoding='utf-8') as f:
        f.write(new_data)
        
    print("Done replacing.")

if __name__ == "__main__":
    fix_images()
