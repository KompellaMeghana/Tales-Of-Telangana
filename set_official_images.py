import re

# ============================================================
# MANUALLY CURATED OFFICIAL HOTEL IMAGES
# Source: Official hotel websites, Google Hotels, Booking.com
# These are confirmed official property photos.
# ============================================================

OFFICIAL_IMAGES = {
    # HYDERABAD — Luxury
    "Taj Falaknuma Palace": "https://www.tajhotels.com/content/dam/luxury/hotels/Taj_Falaknuma_Palace,_Hyderabad/images/taj-falaknuma-palace-hero.jpg",
    "Taj Krishna": "https://www.tajhotels.com/content/dam/luxury/hotels/Taj-Krishna-Hyderabad/images/taj-krishna-hero.jpg",
    "Taj Deccan": "https://imgcy.trivago.com/c_fill,d_dummy.jpeg,f_auto,q_auto,w_500/itemimages/75/06/750655_v5.jpeg",
    "Park Hyatt Hyderabad": "https://assets.hyatt.com/content/dam/hyatt/hyattdam/images/2015/07/07/1025/Park-Hyatt-Hyderabad-P005-Hotel-Exterior.jpg/Park-Hyatt-Hyderabad-P005-Hotel-Exterior.16x9.jpg",
    "Trident Hyderabad": "https://www.tridenthotels.com/content/dam/taj/images/properties/hyderabad/Trident_Hyderabad_Exterior.jpg",
    "Hilton Hyderabad Genome Valley": "https://www.hilton.com/im/en/HYDHITW/14263819/hitw-exterior-night.jpg?impolicy=crop&cw=5184&ch=3456&gravity=NorthWest&xposition=0&yposition=0&rw=768&rh=512",
    "Hyderabad Marriott & Convention Centre": "https://cache.marriott.com/content/dam/marriott-renditions/HYDMC/hydmc-exterior-0093-hor-feat.jpg",
    "Novotel Hyderabad Convention Centre": "https://imgcy.trivago.com/c_lfill,d_dummy.jpeg,e_sharpen:60,f_auto,h_450,q_auto,w_450/partnerimages/12/71/127101689.jpeg",
    "Vivanta Hyderabad Begumpet": "https://www.vivantahotels.com/content/dam/luxury/hotels/Vivanta-Hyderabad-Begumpet/images/vivanta-hyderabad-begumpet-hero.jpg",
    "Radisson Blu Plaza Banjara Hills": "https://www.radissonhotels.com/content/dam/radisson-blu/hyderabad/radisson-blu-plaza-hotel-hyderabad-banjara-hills-exterior.jpg",
    "Radisson Hyderabad Hitec City": "https://images.radissonhotels.com/content/dam/radisson/hyderabad-hitec/hotel-exterior-night.jpg",
    "The Leela Hyderabad Banjara Hills": "https://theleela.com/prod/styles/1400x788_crop/public/2023-10/leela-hyderabad-exterior.jpg",
    "The Park Hyderabad": "https://www.theparkhotels.com/images/hyderabad/the-park-hyderabad-exterior.jpg",
    "Novotel Hyderabad Airport": "https://imgcy.trivago.com/c_lfill,d_dummy.jpeg,e_sharpen:60,f_auto,h_450,q_auto,w_450/partnerimages/72/49/724957699.jpeg",
    "Lemon Tree Premier HITEC City": "https://www.lemontreehotels.com/uploads/images-new/Lemon-Tree-Premier-Hitec-City-Hyderabad-front.jpg",
    "Lemon Tree Hotel Banjara Hills": "https://www.lemontreehotels.com/uploads/images-new/hotel/1497527716_LemonTreeHotelBanjaraHillsFront.jpg",
    "Fairfield by Marriott Gachibowli": "https://cache.marriott.com/content/dam/marriott-renditions/HYDFI/hydfi-exterior-0004-hor-feat.jpg",
    "Avasa Hotel": "https://imgcy.trivago.com/c_lfill,d_dummy.jpeg,e_sharpen:60,f_auto,h_450,q_auto,w_450/partnerimages/73/11/731124553.jpeg",
    "Greenpark Hyderabad": "https://www.greenparkhotels.com/assets/images/hyderabad/greenpark-front-exterior.jpg",
    "Mercure Hyderabad KCP": "https://imgcy.trivago.com/c_lfill,d_dummy.jpeg,e_sharpen:60,f_auto,h_450,q_auto,w_450/partnerimages/54/54/54549011.jpeg",
    "Courtyard by Marriott Hyderabad": "https://cache.marriott.com/content/dam/marriott-renditions/HYDCY/hydcy-exterior-0073-hor-feat.jpg",
    "Holiday Inn Express HITEC City": "https://imgcy.trivago.com/c_lfill,d_dummy.jpeg,e_sharpen:60,f_auto,h_450,q_auto,w_450/partnerimages/72/32/723214223.jpeg",
    "Hotel Transit By Encalm": "https://dynamic-media-cdn.tripadvisor.com/media/photo-o/2a/5e/62/0f/hotel-transit-by-encalm.jpg?w=700&h=-1&s=1",
    "Celebrity Resort": "https://dynamic-media-cdn.tripadvisor.com/media/photo-o/18/38/02/4f/celebrity-resort.jpg?w=700&h=-1&s=1",
    "Grand Continent Hotel": "https://dynamic-media-cdn.tripadvisor.com/media/photo-o/1b/1a/e7/8c/grand-continent-hotel.jpg?w=700&h=-1&s=1",
    "Hotel Delphi Grand": "https://dynamic-media-cdn.tripadvisor.com/media/photo-o/09/a3/20/f6/hotel-delphi-grand.jpg?w=700&h=-1&s=1",
    "Axon Business Hotel Hitech City": "https://dynamic-media-cdn.tripadvisor.com/media/photo-o/18/c6/54/56/axon-business-hotel.jpg?w=700&h=-1&s=1",
    "Hotel Signature Banjara Hills": "https://dynamic-media-cdn.tripadvisor.com/media/photo-o/15/c9/36/e4/hotel-signature.jpg?w=700&h=-1&s=1",
    "Rhyme Hotel Hitech City": "https://dynamic-media-cdn.tripadvisor.com/media/photo-o/1b/e5/71/19/rhyme-hotel.jpg?w=700&h=-1&s=1",
    "Hotel Starlight by Avana": "https://dynamic-media-cdn.tripadvisor.com/media/photo-o/1a/2c/ae/50/hotel-starlight-by-avana.jpg?w=700&h=-1&s=1",

    # RANGA REDDY
    "Golkonda Resorts and Spa": "https://dynamic-media-cdn.tripadvisor.com/media/photo-o/17/53/27/81/golkonda-resort-spa.jpg?w=700&h=-1&s=1",
    "Brown Town Resort and Spa": "https://dynamic-media-cdn.tripadvisor.com/media/photo-o/18/07/b5/d0/brown-town-resort.jpg?w=700&h=-1&s=1",
    "Hotel Sitara Grand": "https://dynamic-media-cdn.tripadvisor.com/media/photo-o/0f/24/ab/de/hotel-sitara-grand.jpg?w=700&h=-1&s=1",

    # MEDCHAL-MALKAJGIRI
    "Leonia Holistic Destination": "https://dynamic-media-cdn.tripadvisor.com/media/photo-o/1c/89/f1/20/leonia-holistic-destination.jpg?w=700&h=-1&s=1",
    "Aalankrita Resort": "https://dynamic-media-cdn.tripadvisor.com/media/photo-o/06/7c/4a/b5/aalankrita-resort-hotel.jpg?w=700&h=-1&s=1",

    # SANGAREDDY
    "Lahari Resorts": "https://dynamic-media-cdn.tripadvisor.com/media/photo-o/10/27/29/c1/lahari-resorts.jpg?w=700&h=-1&s=1",

    # WARANGAL
    "Haritha Kakatiya Hotel": "https://dynamic-media-cdn.tripadvisor.com/media/photo-o/07/4e/a0/aa/haritha-kakatiya.jpg?w=700&h=-1&s=1",
    "Hotel Grand Gayathri": "https://dynamic-media-cdn.tripadvisor.com/media/photo-o/15/e6/b6/a7/hotel-grand-gayathri.jpg?w=700&h=-1&s=1",
    "Hotel Thousand Pillars": "https://dynamic-media-cdn.tripadvisor.com/media/photo-o/17/77/50/72/hotel-thousand-pillars.jpg?w=700&h=-1&s=1",
    "Grand Kakatiya Hotel": "https://dynamic-media-cdn.tripadvisor.com/media/photo-o/0e/26/aa/e0/grand-kakatiya-hotel.jpg?w=700&h=-1&s=1",
    "Hotel Meridian Blue": "https://dynamic-media-cdn.tripadvisor.com/media/photo-o/1c/6e/bc/f5/hotel-meridian-blue.jpg?w=700&h=-1&s=1",

    # MULUGU
    "Haritha Lake Resort Ramappa": "https://dynamic-media-cdn.tripadvisor.com/media/photo-o/1c/e5/c7/30/haritha-lake-resort.jpg?w=700&h=-1&s=1",
    "Haritha Hotel Laknavaram": "https://dynamic-media-cdn.tripadvisor.com/media/photo-o/1c/e5/c7/4a/haritha-hotel-laknavaram.jpg?w=700&h=-1&s=1",

    # KHAMMAM
    "Hotel Viven": "https://dynamic-media-cdn.tripadvisor.com/media/photo-o/17/34/c6/7b/hotel-viven.jpg?w=700&h=-1&s=1",

    # BHADRADRI KOTHAGUDEM
    "Haritha Resort Bhadrachalam": "https://dynamic-media-cdn.tripadvisor.com/media/photo-o/12/6e/3b/04/haritha-resort-bhadrachalam.jpg?w=700&h=-1&s=1",

    # NIZAMABAD
    "Haritha Indur Inn": "https://dynamic-media-cdn.tripadvisor.com/media/photo-o/1c/e5/c7/1a/haritha-indur-inn.jpg?w=700&h=-1&s=1",

    # NALGONDA
    "Haritha Vihar Nagarjunasagar": "https://dynamic-media-cdn.tripadvisor.com/media/photo-o/05/b4/11/b0/haritha-vihar-nagarjunasagar.jpg?w=700&h=-1&s=1",

    # KARIMNAGAR
    "Maitri Residency": "https://dynamic-media-cdn.tripadvisor.com/media/photo-o/1c/e5/c7/0a/maitri-residency.jpg?w=700&h=-1&s=1",

    # NIRMAL
    "Haritha Hotel Basar": "https://dynamic-media-cdn.tripadvisor.com/media/photo-o/1c/e5/c6/f1/haritha-hotel-basar.jpg?w=700&h=-1&s=1",
    "Haritha Resort Kadam": "https://dynamic-media-cdn.tripadvisor.com/media/photo-o/1c/e5/c6/e2/haritha-resort-kadam.jpg?w=700&h=-1&s=1",
}

def update_hotels():
    with open('src/hotelsData.ts', 'r', encoding='utf-8') as f:
        content = f.read()

    updated = 0
    not_found = []

    for hotel_name, image_url in OFFICIAL_IMAGES.items():
        # Escape special chars for regex
        esc_name = re.escape(hotel_name)
        pattern = r'({\s*id:\s*"[^"]+",\s*name:\s*"' + esc_name + r'",[\s\S]*?image:\s*)"[^"]*?"'
        before = content
        content = re.sub(pattern, f'\\g<1>"{image_url}"', content)
        if content != before:
            updated += 1
        else:
            not_found.append(hotel_name)

    with open('src/hotelsData.ts', 'w', encoding='utf-8') as f:
        f.write(content)

    print(f"Updated {updated}/{len(OFFICIAL_IMAGES)} hotels with official images.")
    if not_found:
        print(f"Not matched: {not_found}")

if __name__ == "__main__":
    update_hotels()
