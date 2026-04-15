const https = require('https');
const http = require('http');
const fs = require('fs');
const path = require('path');

const outDir = path.join(__dirname, 'public', 'hotels');
if (!fs.existsSync(outDir)) fs.mkdirSync(outDir, { recursive: true });

// Read hotel data
const content = fs.readFileSync('src/hotelsData.ts', 'utf-8');
const entries = [...content.matchAll(/id:\s*"([^"]+)"[\s\S]*?name:\s*"([^"]+)"[\s\S]*?image:\s*"([^"]+)"/g)];

console.log(`Found ${entries.length} hotels. Downloading images to public/hotels/...`);

async function downloadImage(url, filepath) {
  return new Promise((resolve, reject) => {
    const get = url.startsWith('https') ? https.get : http.get;
    get(url, {
      headers: {
        'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36',
        'Accept': 'image/webp,image/apng,image/*,*/*;q=0.8',
        'Referer': 'https://www.google.com/',
      },
      timeout: 10000
    }, (res) => {
      if (res.statusCode === 301 || res.statusCode === 302) {
        // Follow redirect
        downloadImage(res.headers.location, filepath).then(resolve).catch(reject);
        return;
      }
      if (res.statusCode !== 200) {
        reject(new Error(`HTTP ${res.statusCode}`));
        return;
      }
      const ws = fs.createWriteStream(filepath);
      res.pipe(ws);
      ws.on('finish', () => { ws.close(); resolve(); });
      ws.on('error', reject);
    }).on('error', reject);
  });
}

async function run() {
  let successCount = 0;
  let failedHotels = [];

  for (let i = 0; i < entries.length; i++) {
    const [_, id, name, imageUrl] = entries[i];
    const ext = '.jpg';
    const filename = `${id}${ext}`;
    const filepath = path.join(outDir, filename);

    process.stdout.write(`[${i+1}/${entries.length}] ${name}... `);

    // Skip if already downloaded
    if (fs.existsSync(filepath) && fs.statSync(filepath).size > 5000) {
      console.log('✓ (cached)');
      successCount++;
      continue;
    }

    try {
      await downloadImage(imageUrl, filepath);
      const size = fs.statSync(filepath).size;
      if (size > 5000) {
        console.log(`✓ (${Math.round(size/1024)}KB)`);
        successCount++;
      } else {
        fs.unlinkSync(filepath);
        console.log(`✗ Too small (${size}B)`);
        failedHotels.push({ id, name, url: imageUrl });
      }
    } catch (err) {
      console.log(`✗ ${err.message}`);
      failedHotels.push({ id, name, url: imageUrl });
      if (fs.existsSync(filepath)) fs.unlinkSync(filepath);
    }
  }

  // Now update hotelsData.ts to point to local images
  let updatedContent = content;
  let replaceCount = 0;
  for (const entry of entries) {
    const [_, id, name, oldUrl] = entry;
    const localPath = `/hotels/${id}.jpg`;
    const filepath = path.join(outDir, `${id}.jpg`);
    
    if (fs.existsSync(filepath) && fs.statSync(filepath).size > 5000) {
      const escapedUrl = oldUrl.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
      const before = updatedContent;
      updatedContent = updatedContent.replace(oldUrl, localPath);
      if (updatedContent !== before) replaceCount++;
    }
  }

  fs.writeFileSync('src/hotelsData.ts', updatedContent, 'utf-8');
  
  console.log(`\n========================================`);
  console.log(`Downloaded: ${successCount}/${entries.length}`);
  console.log(`Updated paths: ${replaceCount}`);
  if (failedHotels.length > 0) {
    console.log(`\nFailed downloads:`);
    failedHotels.forEach(h => console.log(`  - ${h.name} (${h.id}): ${h.url.substring(0, 60)}`));
  }
}

run().catch(console.error);
