const https = require('https');
const fs = require('fs');
const path = require('path');

const outDir = path.join(__dirname, 'public', 'hotels');

function fetchUrl(url) {
  return new Promise((resolve, reject) => {
    https.get(url, {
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

async function searchWikimedia(query) {
  const apiUrl = `https://commons.wikimedia.org/w/api.php?action=query&list=search&srsearch=${encodeURIComponent(query)}&srnamespace=6&srlimit=5&format=json`;
  const { data } = await fetchUrl(apiUrl);
  const json = JSON.parse(data);
  const results = json.query?.search || [];
  if (results.length === 0) return null;
  
  for (const result of results) {
    const title = result.title;
    // Skip SVG, PDF, audio files
    if (/\.(svg|pdf|ogg|wav|mp3)$/i.test(title)) continue;
    
    const imageInfoUrl = `https://commons.wikimedia.org/w/api.php?action=query&titles=${encodeURIComponent(title)}&prop=imageinfo&iiprop=url&iiurlwidth=800&format=json`;
    const { data: data2 } = await fetchUrl(imageInfoUrl);
    const json2 = JSON.parse(data2);
    const pages = json2.query?.pages || {};
    const page = Object.values(pages)[0];
    const thumbUrl = page?.imageinfo?.[0]?.thumburl;
    if (thumbUrl) return thumbUrl;
  }
  return null;
}

// Missing hotels with better, broader search queries
const missing = [
  { id: 'h9', queries: ['Vivanta hotel India', 'Taj Vivanta hotel exterior', 'luxury hotel Begumpet'] },
  { id: 'h10', queries: ['Radisson Blu hotel India', 'Radisson hotel exterior building', 'five star hotel India'] },
  { id: 'h11', queries: ['Radisson hotel India Hitec', 'modern hotel India exterior'] },
  { id: 'h12', queries: ['Leela hotel India', 'Leela Palace hotel', 'luxury hotel Banjara Hills'] },
  { id: 'h17', queries: ['Fairfield Marriott India', 'Marriott hotel India exterior', 'business hotel Gachibowli'] },
  { id: 'h23', queries: ['airport hotel India', 'transit hotel airport', 'Rajiv Gandhi airport hotel'] },
  { id: 'h27', queries: ['business hotel room India', 'modern hotel room interior'] },
  { id: 'h29', queries: ['hotel room India interior', 'modern hotel interior bed'] },
  { id: 'h31', queries: ['Golconda fort resort', 'resort Hyderabad lake', 'luxury resort India spa'] },
  { id: 'h33', queries: ['hotel Shamshabad', 'airport hotel India exterior', 'four star hotel India'] },
  { id: 'h34', queries: ['resort destination India', 'holistic resort India', 'resort spa pool India'] },
  { id: 'h35', queries: ['heritage resort India', 'nature resort Hyderabad', 'eco resort India pool'] },
  { id: 'h36', queries: ['resort India pool', 'family resort India', 'water park resort India'] },
  { id: 'h37', queries: ['government hotel India', 'APTDC hotel Telangana', 'hotel building India exterior'] },
  { id: 'h38', queries: ['Warangal city', 'hotel Warangal', 'Warangal Telangana building'] },
  { id: 'h39', queries: ['Ramappa temple', 'Ramappa Lake Telangana', 'UNESCO heritage Telangana'] },
  { id: 'h40', queries: ['Laknavaram Lake', 'hanging bridge Laknavaram', 'Mulugu lake Telangana'] },
  { id: 'h41', queries: ['Khammam city', 'Khammam fort', 'Khammam Telangana'] },
  { id: 'h44', queries: ['Nagarjuna Sagar Dam', 'Nagarjunakonda', 'dam Telangana hotel'] },
  { id: 'h45', queries: ['Karimnagar city Telangana', 'Karimnagar', 'Karimnagar fort'] },
  { id: 'h46', queries: ['Basar Gnana Saraswati temple', 'Basar temple Telangana', 'Nirmal Telangana'] },
  { id: 'h47', queries: ['Kadam dam Telangana', 'Kadam reservoir Nirmal', 'dam reservoir India'] },
  { id: 'h49', queries: ['Kakatiya arch Warangal', 'Warangal fort', 'Kakatiya Kala Thoranam'] },
  { id: 'h50', queries: ['hotel room interior India', 'budget hotel room India'] },
  { id: 'h51', queries: ['Kazipet Junction', 'railway junction hotel India', 'budget hotel India'] },
  { id: 'h53', queries: ['inn hotel India simple', 'budget accommodation India'] },
  { id: 'h54', queries: ['Karimnagar Telangana city view', 'Manair river Karimnagar'] },
  { id: 'h55', queries: ['Krishna hotel India', 'hotel lobby India'] },
  { id: 'h56', queries: ['budget hotel India room', 'OYO hotel India exterior'] },
  { id: 'h57', queries: ['Vemulawada temple Telangana', 'Rajarajeshwara temple', 'temple town India hotel'] },
  { id: 'h58', queries: ['Khammam hotel room', 'hotel room India'] },
  { id: 'h60', queries: ['hotel lobby India interior', 'Indian hotel reception'] },
  { id: 'h61', queries: ['three star hotel India exterior', 'hotel building India'] },
  { id: 'h62', queries: ['OYO townhouse India', 'chain hotel India'] },
  { id: 'h63', queries: ['budget hotel India bed room', 'simple hotel India'] },
];

async function run() {
  let successCount = 0;
  
  for (const hotel of missing) {
    const filepath = path.join(outDir, `${hotel.id}.jpg`);
    
    if (fs.existsSync(filepath) && fs.statSync(filepath).size > 3000) {
      console.log(`[${hotel.id}] cached ✓`);
      successCount++;
      continue;
    }

    let found = false;
    for (const query of hotel.queries) {
      process.stdout.write(`[${hotel.id}] "${query}"... `);
      try {
        const imgUrl = await searchWikimedia(query);
        if (imgUrl) {
          await downloadFile(imgUrl, filepath);
          const size = fs.statSync(filepath).size;
          if (size > 3000) {
            console.log(`✓ (${Math.round(size/1024)}KB)`);
            successCount++;
            found = true;
            break;
          } else {
            fs.unlinkSync(filepath);
            console.log('too small');
          }
        } else {
          console.log('no match');
        }
      } catch (err) {
        console.log(`error: ${err.message}`);
        if (fs.existsSync(filepath)) fs.unlinkSync(filepath);
      }
      await new Promise(r => setTimeout(r, 300));
    }
    if (!found) console.log(`[${hotel.id}] ✗ ALL QUERIES FAILED`);
  }

  // Update hotelsData.ts
  let content = fs.readFileSync('src/hotelsData.ts', 'utf-8');
  let replaceCount = 0;
  
  for (const hotel of missing) {
    const filepath = path.join(outDir, `${hotel.id}.jpg`);
    if (fs.existsSync(filepath) && fs.statSync(filepath).size > 3000) {
      const localPath = `/hotels/${hotel.id}.jpg`;
      const regex = new RegExp(`(id:\\s*"${hotel.id}"[\\s\\S]*?image:\\s*)"[^"]*"`, '');
      const before = content;
      content = content.replace(regex, `$1"${localPath}"`);
      if (content !== before) replaceCount++;
    }
  }

  fs.writeFileSync('src/hotelsData.ts', content, 'utf-8');
  console.log(`\n✅ Downloaded: ${successCount}/${missing.length}`);
  console.log(`✅ Updated paths: ${replaceCount}`);
}

run().catch(console.error);
