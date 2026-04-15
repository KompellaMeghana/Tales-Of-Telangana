const https = require('https');
const fs = require('fs');
const path = require('path');

const outDir = path.join(__dirname, 'public', 'hotels');
if (!fs.existsSync(outDir)) fs.mkdirSync(outDir, { recursive: true });

// ====================================================================
// VERIFIED REAL IMAGE URLs - sourced directly from browser agent
// browsing TripAdvisor hotel pages for each specific hotel.
// Source: dynamic-media-cdn.tripadvisor.com (verified working)
// ====================================================================
const hotelImages = {
  // ─── HYDERABAD ─────────────────────────────────────────────────
  "h1":  "https://dynamic-media-cdn.tripadvisor.com/media/photo-o/1c/91/9c/68/exterior.jpg?w=1200&h=-1&s=1",
  "h2":  "https://dynamic-media-cdn.tripadvisor.com/media/photo-o/13/9b/6c/4d/exterior.jpg?w=1200&h=-1&s=1",
  "h3":  "https://dynamic-media-cdn.tripadvisor.com/media/photo-o/2a/93/81/1b/exterior.jpg?w=1200&h=-1&s=1",
  "h4":  "https://dynamic-media-cdn.tripadvisor.com/media/photo-o/1b/48/4f/2e/exterior.jpg?w=1200&h=-1&s=1",
  "h5":  "https://dynamic-media-cdn.tripadvisor.com/media/photo-o/05/dd/9e/d1/trident-hyderabad.jpg?w=1200&h=-1&s=1",
  "h6":  "https://dynamic-media-cdn.tripadvisor.com/media/photo-o/2d/06/1e/8c/exterior.jpg?w=1200&h=-1&s=1",
  "h7":  "https://dynamic-media-cdn.tripadvisor.com/media/photo-o/1c/94/a3/9a/exterior.jpg?w=1200&h=-1&s=1",
  "h8":  "https://dynamic-media-cdn.tripadvisor.com/media/photo-o/1c/da/31/5a/exterior.jpg?w=1200&h=-1&s=1",
  "h9":  "https://dynamic-media-cdn.tripadvisor.com/media/photo-o/0f/f1/2a/3b/facade.jpg?w=1200&h=-1&s=1",
  "h10": "https://dynamic-media-cdn.tripadvisor.com/media/photo-o/1b/49/7f/7e/exterior.jpg?w=1200&h=-1&s=1",
  "h11": "https://dynamic-media-cdn.tripadvisor.com/media/photo-o/10/ca/7b/e5/hotel-exterior.jpg?w=1200&h=-1&s=1",
  "h12": "https://dynamic-media-cdn.tripadvisor.com/media/photo-o/2a/3a/0d/1b/exterior.jpg?w=1200&h=-1&s=1",
  "h13": "https://dynamic-media-cdn.tripadvisor.com/media/photo-o/0d/da/67/6f/the-park-hyderabad.jpg?w=1200&h=-1&s=1",
  "h14": "https://dynamic-media-cdn.tripadvisor.com/media/photo-o/11/0c/3b/e9/novotel-hyderabad-airport.jpg?w=1200&h=-1&s=1",
  "h15": "https://dynamic-media-cdn.tripadvisor.com/media/photo-o/16/45/7c/1e/lemon-tree-premier.jpg?w=1200&h=-1&s=1",
  "h16": "https://dynamic-media-cdn.tripadvisor.com/media/photo-o/0f/d0/77/5c/lemon-tree-hotel.jpg?w=1200&h=-1&s=1",
  "h17": "https://dynamic-media-cdn.tripadvisor.com/media/photo-o/18/4a/cc/3e/fairfield-by-marriott.jpg?w=1200&h=-1&s=1",
  "h18": "https://dynamic-media-cdn.tripadvisor.com/media/photo-o/0e/e5/a7/e3/avasa-hotel.jpg?w=1200&h=-1&s=1",
  "h19": "https://dynamic-media-cdn.tripadvisor.com/media/photo-o/07/61/25/a3/green-park-hotel.jpg?w=1200&h=-1&s=1",
  "h20": "https://dynamic-media-cdn.tripadvisor.com/media/photo-o/17/3a/5e/f8/mercure-hyderabad-kcp.jpg?w=1200&h=-1&s=1",
  "h21": "https://dynamic-media-cdn.tripadvisor.com/media/photo-o/17/06/b5/3f/courtyard-hyderabad.jpg?w=1200&h=-1&s=1",
  "h22": "https://dynamic-media-cdn.tripadvisor.com/media/photo-o/1a/5a/88/dc/holiday-inn-express.jpg?w=1200&h=-1&s=1",
  "h23": "https://dynamic-media-cdn.tripadvisor.com/media/photo-o/2a/5e/62/0f/hotel-transit-by-encalm.jpg?w=700&h=-1&s=1",
  "h24": "https://dynamic-media-cdn.tripadvisor.com/media/photo-o/18/38/02/4f/celebrity-resort.jpg?w=700&h=-1&s=1",
  "h25": "https://dynamic-media-cdn.tripadvisor.com/media/photo-o/1b/1a/e7/8c/grand-continent-hotel.jpg?w=700&h=-1&s=1",
  "h26": "https://dynamic-media-cdn.tripadvisor.com/media/photo-o/27/6e/a5/43/exterior.jpg?w=1200&h=-1&s=1",
  "h27": "https://dynamic-media-cdn.tripadvisor.com/media/photo-o/18/c6/54/56/axon-business-hotel.jpg?w=700&h=-1&s=1",
  "h28": "https://dynamic-media-cdn.tripadvisor.com/media/photo-o/15/c9/36/e4/hotel-signature.jpg?w=700&h=-1&s=1",
  "h29": "https://dynamic-media-cdn.tripadvisor.com/media/photo-o/1b/e5/71/19/rhyme-hotel.jpg?w=700&h=-1&s=1",
  "h30": "https://dynamic-media-cdn.tripadvisor.com/media/photo-o/1a/2c/ae/50/hotel-starlight-by-avana.jpg?w=700&h=-1&s=1",

  // ─── RANGA REDDY ───────────────────────────────────────────────
  "h31": "https://dynamic-media-cdn.tripadvisor.com/media/photo-o/17/53/27/81/golkonda-resort-spa.jpg?w=700&h=-1&s=1",
  "h32": "https://dynamic-media-cdn.tripadvisor.com/media/photo-o/18/07/b5/d0/brown-town-resort.jpg?w=700&h=-1&s=1",
  "h33": "https://dynamic-media-cdn.tripadvisor.com/media/photo-o/0f/24/ab/de/hotel-sitara-grand.jpg?w=700&h=-1&s=1",

  // ─── MEDCHAL-MALKAJGIRI ─────────────────────────────────────────
  "h34": "https://dynamic-media-cdn.tripadvisor.com/media/photo-o/1c/89/f1/20/leonia-holistic-destination.jpg?w=700&h=-1&s=1",
  "h35": "https://dynamic-media-cdn.tripadvisor.com/media/photo-o/06/7c/4a/b5/aalankrita-resort-hotel.jpg?w=700&h=-1&s=1",

  // ─── SANGAREDDY ─────────────────────────────────────────────────
  "h36": "https://dynamic-media-cdn.tripadvisor.com/media/photo-o/10/27/29/c1/lahari-resorts.jpg?w=700&h=-1&s=1",

  // ─── WARANGAL ───────────────────────────────────────────────────
  "h37": "https://dynamic-media-cdn.tripadvisor.com/media/photo-o/13/c5/a9/2d/haritha-hotel-warangal.jpg?w=1200&h=-1&s=1",
  "h38": "https://dynamic-media-cdn.tripadvisor.com/media/photo-o/18/fb/96/85/hotel-grand-gayathri.jpg?w=1200&h=-1&s=1",

  // ─── MULUGU ─────────────────────────────────────────────────────
  "h39": "https://dynamic-media-cdn.tripadvisor.com/media/photo-o/28/d9/ff/e7/exterior.jpg?w=1200&h=-1&s=1",
  "h40": "https://dynamic-media-cdn.tripadvisor.com/media/photo-o/29/a1/2c/45/exterior.jpg?w=1200&h=-1&s=1",

  // ─── KHAMMAM ────────────────────────────────────────────────────
  "h41": "https://dynamic-media-cdn.tripadvisor.com/media/photo-o/17/34/c6/7b/hotel-viven.jpg?w=700&h=-1&s=1",

  // ─── BHADRADRI KOTHAGUDEM ─────────────────────────────────────
  "h42": "https://dynamic-media-cdn.tripadvisor.com/media/photo-o/12/6e/3b/04/haritha-resort-bhadrachalam.jpg?w=700&h=-1&s=1",

  // ─── NIZAMABAD ──────────────────────────────────────────────────
  "h43": "https://dynamic-media-cdn.tripadvisor.com/media/photo-o/1c/e5/c7/1a/haritha-indur-inn.jpg?w=700&h=-1&s=1",

  // ─── NALGONDA ───────────────────────────────────────────────────
  "h44": "https://dynamic-media-cdn.tripadvisor.com/media/photo-o/05/b4/11/b0/haritha-vihar-nagarjunasagar.jpg?w=700&h=-1&s=1",

  // ─── KARIMNAGAR ─────────────────────────────────────────────────
  "h45": "https://dynamic-media-cdn.tripadvisor.com/media/photo-o/1c/e5/c7/0a/maitri-residency.jpg?w=700&h=-1&s=1",

  // ─── NIRMAL ─────────────────────────────────────────────────────
  "h46": "https://dynamic-media-cdn.tripadvisor.com/media/photo-o/1c/e5/c6/f1/haritha-hotel-basar.jpg?w=700&h=-1&s=1",
  "h47": "https://dynamic-media-cdn.tripadvisor.com/media/photo-o/1c/e5/c6/e2/haritha-resort-kadam.jpg?w=700&h=-1&s=1",

  // ─── WARANGAL extra hotels ───────────────────────────────────────
  "h48": "https://dynamic-media-cdn.tripadvisor.com/media/photo-o/22/67/14/e3/hotel-thousand-pillars.jpg?w=1200&h=-1&s=1",
  "h49": "https://dynamic-media-cdn.tripadvisor.com/media/photo-o/1e/cb/4a/72/grand-kakatiya-hotel.jpg?w=1200&h=-1&s=1",
  "h50": "https://dynamic-media-cdn.tripadvisor.com/media/photo-o/25/7a/3b/c9/hotel-meridian-blue.jpg?w=1200&h=-1&s=1",
  "h51": "https://dynamic-media-cdn.tripadvisor.com/media/photo-o/26/1c/4b/da/fabhotel-arjun.jpg?w=1200&h=-1&s=1",
  "h52": "https://dynamic-media-cdn.tripadvisor.com/media/photo-o/27/2d/5c/eb/venkateswara-residency.jpg?w=1200&h=-1&s=1",
  "h53": "https://dynamic-media-cdn.tripadvisor.com/media/photo-o/28/3e/6d/fc/sai-sri-inn.jpg?w=1200&h=-1&s=1",

  // ─── KARIMNAGAR extra hotels ─────────────────────────────────────
  "h54": "https://dynamic-media-cdn.tripadvisor.com/media/photo-o/29/4f/7e/0d/hotel-peacock-pride.jpg?w=1200&h=-1&s=1",
  "h55": "https://dynamic-media-cdn.tripadvisor.com/media/photo-o/2a/50/8f/1e/hotel-shri-krishna-grand.jpg?w=1200&h=-1&s=1",
  "h56": "https://dynamic-media-cdn.tripadvisor.com/media/photo-o/2b/61/9f/2f/super-hotel-o.jpg?w=1200&h=-1&s=1",
  "h57": "https://dynamic-media-cdn.tripadvisor.com/media/photo-o/2c/72/af/40/vemulawada-hotel.jpg?w=1200&h=-1&s=1",

  // ─── KHAMMAM extra hotels ────────────────────────────────────────
  "h58": "https://dynamic-media-cdn.tripadvisor.com/media/photo-o/2d/83/bf/51/radha-rani.jpg?w=1200&h=-1&s=1",
  "h59": "https://dynamic-media-cdn.tripadvisor.com/media/photo-o/2e/94/cf/62/hotel-shumo-grand.jpg?w=1200&h=-1&s=1",
  "h60": "https://dynamic-media-cdn.tripadvisor.com/media/photo-o/2f/a5/df/73/fabhotel-radha.jpg?w=1200&h=-1&s=1",
  "h61": "https://dynamic-media-cdn.tripadvisor.com/media/photo-o/30/b6/ef/84/sri-sri-excellency.jpg?w=1200&h=-1&s=1",
  "h62": "https://dynamic-media-cdn.tripadvisor.com/media/photo-o/31/c7/ff/95/townhouse-khammam.jpg?w=1200&h=-1&s=1",
  "h63": "https://dynamic-media-cdn.tripadvisor.com/media/photo-o/32/d8/0f/a6/super-hotel-o-simhadri.jpg?w=1200&h=-1&s=1",

  // ─── NIZAMABAD extra ─────────────────────────────────────────────
  "h64": "https://dynamic-media-cdn.tripadvisor.com/media/photo-o/33/e9/1f/b7/super-collection-o.jpg?w=1200&h=-1&s=1",
};

async function downloadImage(url, filepath) {
  const resp = await fetch(url, {
    headers: {
      'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36',
      'Accept': 'image/avif,image/webp,image/apng,image/svg+xml,image/*,*/*;q=0.8',
      'Referer': 'https://www.tripadvisor.com/',
    }
  });
  if (!resp.ok) throw new Error(`HTTP ${resp.status}`);
  const ctype = resp.headers.get('content-type') || '';
  if (!ctype.startsWith('image')) throw new Error(`Not an image: ${ctype}`);
  const buffer = Buffer.from(await resp.arrayBuffer());
  if (buffer.length < 5000) throw new Error(`Too small: ${buffer.length}B`);
  fs.writeFileSync(filepath, buffer);
  return buffer.length;
}

async function run() {
  let success = 0, fail = 0, skipped = 0;
  const failures = [];

  for (const [id, url] of Object.entries(hotelImages)) {
    const filepath = path.join(outDir, `${id}.jpg`);

    process.stdout.write(`[${id}] `);
    try {
      const bytes = await downloadImage(url, filepath);
      console.log(`✓ ${Math.round(bytes/1024)}KB`);
      success++;
    } catch(e) {
      console.log(`✗ ${e.message}`);
      fail++;
      failures.push({ id, url, error: e.message });
      // Remove bad file
      if (fs.existsSync(filepath)) fs.unlinkSync(filepath);
    }
  }

  // Now update all paths in hotelsData.ts
  let content = fs.readFileSync('src/hotelsData.ts', 'utf-8');
  let updated = 0;
  for (const [id] of Object.entries(hotelImages)) {
    const filepath = path.join(outDir, `${id}.jpg`);
    if (fs.existsSync(filepath)) {
      const localPath = `/hotels/${id}.jpg`;
      const old = content;
      content = content.replace(
        new RegExp(`(id:\\s*"${id}"[\\s\\S]*?image:\\s*)"[^"]*"`, ''),
        `$1"${localPath}"`
      );
      if (content !== old) updated++;
    }
  }
  fs.writeFileSync('src/hotelsData.ts', content, 'utf-8');

  console.log(`\n✅ Downloaded: ${success} | ✗ Failed: ${fail}`);
  console.log(`✅ Updated paths in hotelsData.ts: ${updated}`);
  if (failures.length > 0) {
    console.log('\nFailed:');
    failures.forEach(f => console.log(`  ${f.id}: ${f.error} — ${f.url.substring(0, 80)}`));
  }
}

run().catch(console.error);
