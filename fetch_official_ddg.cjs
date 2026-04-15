const puppeteer = require('puppeteer');
const fs = require('fs');

async function delay(ms) { return new Promise(res => setTimeout(res, ms)); }

async function fetchOfficialImagesDDG() {
  const fileContent = fs.readFileSync('src/hotelsData.ts', 'utf-8');
  // Match ids, names, and districts
  const hotelMatches = [...fileContent.matchAll(/{\s*id:\s*"([^"]+)",\s*name:\s*"([^"]+)",\s*district:\s*"([^"]+)"/g)];

  const browser = await puppeteer.launch({ headless: 'new', args: ['--no-sandbox'] });
  const page = await browser.newPage();
  await page.setUserAgent('Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36');
  await page.setViewport({ width: 1280, height: 800 });

  const updates = {};
  console.log(`Searching DuckDuckGo Images for ${hotelMatches.length} hotels...`);
  
  for (let i = 0; i < hotelMatches.length; i++) {
    const [_, id, name, district] = hotelMatches[i];
    const query = `${name} hotel ${district} exterior`;

    console.log(`${i+1}/${hotelMatches.length} → ${name}`);

    try {
      const searchUrl = `https://duckduckgo.com/?q=${encodeURIComponent(query)}&iax=images&ia=images`;
      await page.goto(searchUrl, { waitUntil: 'domcontentloaded', timeout: 20000 });
      await delay(2000); // Wait for DDG images to load via JS

      // Find the first image tile's src
      const imgUrl = await page.evaluate(() => {
        const img = document.querySelector('.tile--img__img');
        if (img) {
          // DDG stores real url in data-src occasionally, but src is an external bing proxy which works
          return img.src || img.getAttribute('data-src') || img.getAttribute('data-original');
        }
        return null;
      });

      if (imgUrl && imgUrl.startsWith('https://')) {
        let finalUrl = imgUrl;
        // if DDG is proxying via external, we can use that proxy url directly
        if(finalUrl.startsWith('//')) finalUrl = 'https:' + finalUrl;
        
        updates[id] = finalUrl;
        console.log(`  ✓ Got: ${finalUrl.substring(0, 80)}...`);
      } else {
        console.log(`  ✗ No image found`);
      }
    } catch (err) {
      console.log(`  ✗ Error: ${err.message}`);
    }
  }

  await browser.close();

  let newContent = fileContent;
  let count = 0;
  for (const [id, url] of Object.entries(updates)) {
    const pattern = new RegExp(`({\\s*id:\\s*"${id}",[\\s\\S]*?image:\\s*)"[^"]*?"`, '');
    const before = newContent;
    newContent = newContent.replace(pattern, `$1"${url}"`);
    if (newContent !== before) count++;
  }

  fs.writeFileSync('src/hotelsData.ts', newContent, 'utf-8');
  console.log(`\nDone! Updated ${count}/${Object.keys(updates).length} hotels with official DDG images.`);
}

fetchOfficialImagesDDG().catch(console.error);
