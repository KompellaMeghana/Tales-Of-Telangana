const https = require('https');
const fs = require('fs');
const path = require('path');

const outDir = path.join(__dirname, 'public', 'hotels');
if (!fs.existsSync(outDir)) fs.mkdirSync(outDir, { recursive: true });

function fetchUrl(url) {
  return new Promise((resolve, reject) => {
    const get = url.startsWith('https') ? https.get : require('http').get;
    get(url, {
      headers: { 'User-Agent': 'TalesOfTelangana/1.0 (contact@talesoftelangana.in)' },
      timeout: 15000
    }, (res) => {
      if (res.statusCode === 301 || res.statusCode === 302) {
        fetchUrl(res.headers.location).then(resolve).catch(reject);
        return;
      }
      let data = '';
      res.on('data', c => data += c);
      res.on('end', () => resolve({ status: res.statusCode, data }));
    }).on('error', reject);
  });
}

function downloadFile(url, filepath) {
  return new Promise((resolve, reject) => {
    https.get(url, {
      headers: { 'User-Agent': 'TalesOfTelangana/1.0 (contact@talesoftelangana.in)' },
      timeout: 15000
    }, (res) => {
      if (res.statusCode === 301 || res.statusCode === 302) {
        downloadFile(res.headers.location, filepath).then(resolve).catch(reject);
        return;
      }
      if (res.statusCode !== 200) { reject(new Error(`HTTP ${res.statusCode}`)); return; }
      const ws = fs.createWriteStream(filepath);
      res.pipe(ws);
      ws.on('finish', () => { ws.close(); resolve(); });
    }).on('error', reject);
  });
}

// Hotel name -> Wikimedia search query
const hotels = [
  { id: 'h1', query: 'Falaknuma Palace Hyderabad' },
  { id: 'h2', query: 'Taj Krishna Hyderabad hotel' },
  { id: 'h3', query: 'Taj Deccan Hyderabad' },
  { id: 'h4', query: 'Park Hyatt Hyderabad' },
  { id: 'h5', query: 'Trident Hotel Hyderabad' },
  { id: 'h6', query: 'Hilton Hyderabad' },
  { id: 'h7', query: 'Marriott Hotel Hyderabad' },
  { id: 'h8', query: 'Novotel Hyderabad' },
  { id: 'h9', query: 'Vivanta Begumpet Hyderabad' },
  { id: 'h10', query: 'Radisson Blu Hyderabad' },
  { id: 'h11', query: 'Radisson Hitec City Hyderabad' },
  { id: 'h12', query: 'Leela Palace Hyderabad' },
  { id: 'h13', query: 'The Park Hotel Hyderabad' },
  { id: 'h14', query: 'Novotel Airport Hyderabad' },
  { id: 'h15', query: 'Lemon Tree Hyderabad' },
  { id: 'h16', query: 'Lemon Tree Banjara Hills' },
  { id: 'h17', query: 'Fairfield Marriott Hyderabad' },
  { id: 'h18', query: 'Avasa Hotel Hyderabad' },
  { id: 'h19', query: 'Green Park Hotel Hyderabad' },
  { id: 'h20', query: 'Mercure Hotel Hyderabad' },
  { id: 'h21', query: 'Courtyard Marriott Hyderabad' },
  { id: 'h22', query: 'Holiday Inn Hyderabad' },
  { id: 'h23', query: 'transit hotel Hyderabad airport' },
  { id: 'h24', query: 'Celebrity Resort Hyderabad' },
  { id: 'h25', query: 'Grand Continent Hotel Hyderabad' },
  { id: 'h26', query: 'Delphi Grand Hotel Hyderabad' },
  { id: 'h27', query: 'business hotel Hyderabad Hitec' },
  { id: 'h28', query: 'Hotel Banjara Hills Hyderabad' },
  { id: 'h29', query: 'hotel Hitec City Hyderabad room' },
  { id: 'h30', query: 'hotel room luxury Hyderabad' },
  { id: 'h31', query: 'Golkonda Resorts Hyderabad' },
  { id: 'h32', query: 'resort spa Hyderabad nature' },
  { id: 'h33', query: 'Hotel Shamshabad Airport Hyderabad' },
  { id: 'h34', query: 'Leonia resort Hyderabad' },
  { id: 'h35', query: 'Aalankrita Resort Hyderabad' },
  { id: 'h36', query: 'Lahari Resorts Telangana' },
  { id: 'h37', query: 'Kakatiya Hotel Warangal' },
  { id: 'h38', query: 'hotel Warangal Telangana' },
  { id: 'h39', query: 'Ramappa Temple Warangal hotel' },
  { id: 'h40', query: 'Laknavaram Lake resort' },
  { id: 'h41', query: 'Hotel Khammam Telangana' },
  { id: 'h42', query: 'Bhadrachalam temple hotel' },
  { id: 'h43', query: 'Nizamabad hotel Telangana' },
  { id: 'h44', query: 'Nagarjunasagar dam hotel' },
  { id: 'h45', query: 'Karimnagar hotel Telangana' },
  { id: 'h46', query: 'Basar temple Nirmal hotel' },
  { id: 'h47', query: 'Kadam dam resort Nirmal' },
  { id: 'h48', query: 'Thousand Pillars temple hotel Warangal' },
  { id: 'h49', query: 'Kakatiya hotel grand Warangal' },
  { id: 'h50', query: 'hotel room blue Warangal' },
  { id: 'h51', query: 'budget hotel Kazipet Warangal' },
  { id: 'h52', query: 'residency hotel Warangal' },
  { id: 'h53', query: 'inn hotel Warangal room' },
  { id: 'h54', query: 'hotel Karimnagar city' },
  { id: 'h55', query: 'hotel Krishna Karimnagar' },
  { id: 'h56', query: 'hotel Karimnagar budget' },
  { id: 'h57', query: 'Vemulawada temple hotel' },
  { id: 'h58', query: 'hotel Khammam city room' },
  { id: 'h59', query: 'hotel grand Khammam' },
  { id: 'h60', query: 'hotel residency Khammam' },
  { id: 'h61', query: 'hotel excellency Khammam' },
  { id: 'h62', query: 'OYO townhouse Khammam' },
  { id: 'h63', query: 'hotel Khammam budget room' },
  { id: 'h64', query: 'hotel Nizamabad Telangana' },
];

async function searchWikimedia(query) {
  const apiUrl = `https://commons.wikimedia.org/w/api.php?action=query&list=search&srsearch=${encodeURIComponent(query)}&srnamespace=6&srlimit=3&format=json`;
  const { data } = await fetchUrl(apiUrl);
  const json = JSON.parse(data);
  const results = json.query?.search || [];
  if (results.length === 0) return null;
  
  // Get the image URL from the first result
  const title = results[0].title;
  const imageInfoUrl = `https://commons.wikimedia.org/w/api.php?action=query&titles=${encodeURIComponent(title)}&prop=imageinfo&iiprop=url&iiurlwidth=800&format=json`;
  const { data: data2 } = await fetchUrl(imageInfoUrl);
  const json2 = JSON.parse(data2);
  const pages = json2.query?.pages || {};
  const page = Object.values(pages)[0];
  const thumbUrl = page?.imageinfo?.[0]?.thumburl;
  return thumbUrl || null;
}

async function run() {
  let successCount = 0;
  
  for (const hotel of hotels) {
    const filepath = path.join(outDir, `${hotel.id}.jpg`);
    
    // Skip cached
    if (fs.existsSync(filepath) && fs.statSync(filepath).size > 5000) {
      process.stdout.write(`[${hotel.id}] cached ✓\n`);
      successCount++;
      continue;
    }

    process.stdout.write(`[${hotel.id}] Searching "${hotel.query}"... `);
    try {
      const imgUrl = await searchWikimedia(hotel.query);
      if (imgUrl) {
        await downloadFile(imgUrl, filepath);
        const size = fs.statSync(filepath).size;
        if (size > 3000) {
          console.log(`✓ (${Math.round(size/1024)}KB)`);
          successCount++;
        } else {
          fs.unlinkSync(filepath);
          console.log('✗ too small');
        }
      } else {
        console.log('✗ no results');
      }
    } catch (err) {
      console.log(`✗ ${err.message}`);
      if (fs.existsSync(filepath)) fs.unlinkSync(filepath);
    }
    
    // Rate limit
    await new Promise(r => setTimeout(r, 500));
  }

  // Update hotelsData.ts
  let content = fs.readFileSync('src/hotelsData.ts', 'utf-8');
  let replaceCount = 0;
  
  for (const hotel of hotels) {
    const filepath = path.join(outDir, `${hotel.id}.jpg`);
    if (fs.existsSync(filepath) && fs.statSync(filepath).size > 3000) {
      const localPath = `/hotels/${hotel.id}.jpg`;
      // Match the image field for this hotel ID
      const regex = new RegExp(`(id:\\s*"${hotel.id}"[\\s\\S]*?image:\\s*)"[^"]*"`, '');
      const before = content;
      content = content.replace(regex, `$1"${localPath}"`);
      if (content !== before) replaceCount++;
    }
  }

  fs.writeFileSync('src/hotelsData.ts', content, 'utf-8');
  console.log(`\n✅ Downloaded: ${successCount}/${hotels.length}`);
  console.log(`✅ Updated paths: ${replaceCount}`);
}

run().catch(console.error);
