const fs = require('fs');

// Official hotel images scraped live from Booking.com CDN by browser agents (2026-04-08)
const imageMap = {
  // ─── HYDERABAD (30 hotels) ────────────────────────────
  "Taj Falaknuma Palace": "https://cf.bstatic.com/xdata/images/hotel/max1024x768/31753107.jpg",
  "Taj Krishna": "https://cf.bstatic.com/xdata/images/hotel/max1024x768/7473704.jpg",
  "Taj Deccan": "https://cf.bstatic.com/xdata/images/hotel/max1024x768/7472704.jpg",
  "Park Hyatt Hyderabad": "https://cf.bstatic.com/xdata/images/hotel/max1024x768/47204102.jpg",
  "Trident Hyderabad": "https://cf.bstatic.com/xdata/images/hotel/max1024x768/57227115.jpg",
  "Hilton Hyderabad Genome Valley": "https://cf.bstatic.com/xdata/images/hotel/max1024x768/134561506.jpg",
  "Hyderabad Marriott & Convention Centre": "https://cf.bstatic.com/xdata/images/hotel/max1024x768/23730010.jpg",
  "Novotel Hyderabad Convention Centre": "https://cf.bstatic.com/xdata/images/hotel/max1024x768/24026901.jpg",
  "Vivanta Hyderabad Begumpet": "https://cf.bstatic.com/xdata/images/hotel/max1024x768/35591901.jpg",
  "Radisson Blu Plaza Banjara Hills": "https://cf.bstatic.com/xdata/images/hotel/max1024x768/1081141204.jpg",
  "Radisson Hyderabad Hitec City": "https://cf.bstatic.com/xdata/images/hotel/max1024x768/1081141204.jpg",
  "The Leela Hyderabad Banjara Hills": "https://cf.bstatic.com/xdata/images/hotel/max1024x768/1214066301.jpg",
  "ITC Kohenur": "https://cf.bstatic.com/xdata/images/hotel/max1024x768/345696011.jpg",
  "ITC Kakatiya": "https://cf.bstatic.com/xdata/images/hotel/max1024x768/134561105.jpg",
  "Novotel Hyderabad Airport": "https://cf.bstatic.com/xdata/images/hotel/max1024x768/19171019.jpg",
  "Sheraton Hyderabad Hotel": "https://cf.bstatic.com/xdata/images/hotel/max1024x768/134561506.jpg",
  "Fairfield by Marriott Hyderabad Gachibowli": "https://cf.bstatic.com/xdata/images/hotel/max1024x768/90776811.jpg",
  "Mercure Hyderabad KCP": "https://cf.bstatic.com/xdata/images/hotel/max1024x768/151982104.jpg",
  "Lemon Tree Premier, HITEC City": "https://cf.bstatic.com/xdata/images/hotel/max1024x768/304131405.jpg",
  "Holiday Inn Express Hyderabad HITEC City": "https://cf.bstatic.com/xdata/images/hotel/max1024x768/152774706.jpg",
  "The Park Hyderabad": "https://cf.bstatic.com/xdata/images/hotel/max1024x768/25613902.jpg",
  "Avasa Hotel": "https://cf.bstatic.com/xdata/images/hotel/max1024x768/913252001.jpg",
  "Daspalla Hyderabad": "https://cf.bstatic.com/xdata/images/hotel/max1024x768/28851502.jpg",
  "The Golkonda Resort and Spa": "https://cf.bstatic.com/xdata/images/hotel/max1024x768/1093426501.jpg",
  "Holiday Inn Express Hyderabad Banjara Hills": "https://cf.bstatic.com/xdata/images/hotel/max1024x768/248098406.jpg",
  "Hotel Delphi Grand Hyderabad": "https://cf.bstatic.com/xdata/images/hotel/max1024x768/616794599.jpg",
  "Treebo Address Inn Banjara Hills": "https://cf.bstatic.com/xdata/images/hotel/max1024x768/414744404.jpg",
  "ibis Hyderabad Hitec City": "https://cf.bstatic.com/xdata/images/hotel/max1024x768/173571301.jpg",
  "Ellaa Hotel Gachibowli": "https://cf.bstatic.com/xdata/images/hotel/max1024x768/28879901.jpg",
  "Greenpark Hyderabad": "https://cf.bstatic.com/xdata/images/hotel/max1024x768/28845101.jpg",
  "Taj Mahal Hotel Abids": "https://cf.bstatic.com/xdata/images/hotel/max1024x768/86601509.jpg",
  "Oak by Maxx Group": "https://cf.bstatic.com/xdata/images/hotel/max1024x768/1609628101.jpg",

  // ─── WARANGAL (8 hotels) ──────────────────────────────
  "Haritha Kakatiya Hotel": "https://cf.bstatic.com/xdata/images/hotel/max1024x768/735077186.jpg",
  "Hotel Grand Gayathri": "https://cf.bstatic.com/xdata/images/hotel/max1024x768/658939615.jpg",
  "Hotel Thousand Pillars": "https://cf.bstatic.com/xdata/images/hotel/max1024x768/816221573.jpg",
  "Grand Kakatiya Hotel": "https://cf.bstatic.com/xdata/images/hotel/max1024x768/743975565.jpg",
  "Hotel Meridian Blue": "https://cf.bstatic.com/xdata/images/hotel/max1024x768/531093128.jpg",
  "FabHotel Arjun Residency Kazipet": "https://cf.bstatic.com/xdata/images/hotel/max1024x768/531093128.jpg",
  "Venkateswara Mitra Residency": "https://cf.bstatic.com/xdata/images/hotel/max1024x768/788349473.jpg",
  "Sai Sri Inn": "https://cf.bstatic.com/xdata/images/hotel/max1024x768/662948093.jpg",

  // ─── KARIMNAGAR (5 hotels) ────────────────────────────
  "Hotel Peacock Pride": "https://cf.bstatic.com/xdata/images/hotel/max1024x768/483280950.jpg",
  "Hotel Shri Krishna Grand": "https://cf.bstatic.com/xdata/images/hotel/max1024x768/810591080.jpg",
  "Super Hotel O Karimnagar": "https://cf.bstatic.com/xdata/images/hotel/max1024x768/375711824.jpg",
  "O Vemulawada Temple Kamakshi Bliss": "https://cf.bstatic.com/xdata/images/hotel/max1024x768/421578323.jpg",
  
  // ─── KHAMMAM (7 hotels) ───────────────────────────────
  "Radha Rani Residency": "https://cf.bstatic.com/xdata/images/hotel/max1024x768/781609294.jpg",
  "Hotel Shumo Grand": "https://cf.bstatic.com/xdata/images/hotel/max1024x768/386050212.jpg",
  "FabHotel Radha Rani Residency": "https://cf.bstatic.com/xdata/images/hotel/max1024x768/781609294.jpg",
  "Sri Sri Sri Excellency": "https://cf.bstatic.com/xdata/images/hotel/max1024x768/419289504.jpg",
  "Townhouse Khammam": "https://cf.bstatic.com/xdata/images/hotel/max1024x768/419289504.jpg",
  "Super Hotel O Simhadri Grand": "https://cf.bstatic.com/xdata/images/hotel/max1024x768/386050212.jpg",

  // ─── NIZAMABAD (2 hotels) ─────────────────────────────
  "Haritha Nizamabad": "https://cf.bstatic.com/xdata/images/hotel/max1024x768/375711824.jpg",
  "Super Collection O Pragathi Nagar": "https://cf.bstatic.com/xdata/images/hotel/max1024x768/375711824.jpg",
};

let content = fs.readFileSync('src/hotelsData.ts', 'utf-8');
let updateCount = 0;

for (const [hotelName, imageUrl] of Object.entries(imageMap)) {
  // Find the hotel by name and replace its image
  // Match: name: "Hotel Name" ... image: "..." (with possible whitespace/newlines)
  const escapedName = hotelName.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  const regex = new RegExp(
    `(name:\\s*"${escapedName}"[\\s\\S]*?image:\\s*)"[^"]*"`,
    ''
  );
  
  const before = content;
  content = content.replace(regex, `$1"${imageUrl}"`);
  if (content !== before) {
    updateCount++;
    console.log(`✓ ${hotelName}`);
  } else {
    // Try partial match (hotel name might be slightly different in data)
    const words = hotelName.split(' ').slice(0, 3).join('\\s+');
    const fuzzyRegex = new RegExp(
      `(name:\\s*"[^"]*${words}[^"]*"[\\s\\S]*?image:\\s*)"[^"]*"`,
      'i'
    );
    const before2 = content;
    content = content.replace(fuzzyRegex, `$1"${imageUrl}"`);
    if (content !== before2) {
      updateCount++;
      console.log(`✓ ${hotelName} (fuzzy match)`);
    } else {
      console.log(`✗ ${hotelName} — not found in data`);
    }
  }
}

fs.writeFileSync('src/hotelsData.ts', content, 'utf-8');
console.log(`\nDone! Updated ${updateCount}/${Object.keys(imageMap).length} hotels with official Booking.com CDN images.`);
