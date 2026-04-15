const puppeteer = require('puppeteer');
const fs = require('fs');

async function delay(ms) { return new Promise(res => setTimeout(res, ms)); }

async function fetchOfficialImages() {
  const fileContent = fs.readFileSync('src/hotelsData.ts', 'utf-8');
  const hotelMatches = [...fileContent.matchAll(/{\s*id:\s*"([^"]+)",\s*name:\s*"([^"]+)",\s*district:\s*"([^"]+)"/g)];

  const browser = await puppeteer.launch({ headless: 'new', args: ['--no-sandbox'] });
  const page = await browser.newPage();
  await page.setUserAgent('Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36');
  await page.setViewport({ width: 1280, height: 800 });

  const updates = {};

  console.log(`Searching Google Images for ${hotelMatches.length} hotels...`);
  for (let i = 0; i < hotelMatches.length; i++) {
    const [_, id, name, district] = hotelMatches[i];
    const query = `${name} ${district} hotel official`;

    console.log(`${i+1}/${hotelMatches.length} → ${name}`);

    try {
      const searchUrl = `https://www.google.com/search?q=${encodeURIComponent(query)}&tbm=isch&safe=off`;
      await page.goto(searchUrl, { waitUntil: 'domcontentloaded', timeout: 15000 });
      await delay(1500);

      // Click the first image tile to get the full-size image panel
      const firstTile = await page.$('g-img.mNsIhb img, img.rg_i, div[data-ri="0"] img, div.islrc div.isv-r a');
      if (firstTile) {
        await firstTile.click();
        await delay(2000); // Wait for side panel

        // The side panel shows the full-size image
        const fullSizeUrl = await page.evaluate(() => {
          // Try the side panel image
          const sideImg = document.querySelector('img.sFlh5c, img.r48jcc, div[data-id] img[src^="https://"], .tvh9oe img[src^="https://"]');
          if (sideImg && sideImg.src && sideImg.src.startsWith('https://') && !sideImg.src.includes('google.com/images/branding') && !sideImg.src.includes('gstatic.com/images')) {
            return sideImg.src;
          }
          // Fallback: grab all images in the side panel
          const allImgs = [...document.querySelectorAll('img[src^="https://"]')];
          const valid = allImgs.filter(img => {
            const src = img.src;
            return src &&
              !src.includes('google.com') &&
              !src.includes('gstatic.com/images') &&
              !src.includes('youtube.com') &&
              img.naturalWidth > 200;
          });
          return valid.length > 0 ? valid[0].src : null;
        });

        if (fullSizeUrl && fullSizeUrl.startsWith('https://')) {
          updates[id] = fullSizeUrl;
          console.log(`  ✓ Got: ${fullSizeUrl.substring(0, 80)}...`);
          continue;
        }
      }

      // Fallback: get best thumbnail from Google's search result page
      const thumbUrl = await page.evaluate(() => {
        const imgs = [...document.querySelectorAll('img[src^="https://encrypted-tbn0.gstatic.com"]')];
        // The bigger ones tend to be the actual photo
        const sorted = imgs.sort((a, b) => (b.naturalWidth || 0) - (a.naturalWidth || 0));
        return sorted.length > 0 ? sorted[0].src : null;
      });

      if (thumbUrl) {
        updates[id] = thumbUrl;
        console.log(`  ✓ Thumb: ${thumbUrl.substring(0, 80)}...`);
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
    const escapedUrl = url.replace(/[.*+?^${}()|[\]\\]/g, '\\$&').replace(/&/g, '&');
    const pattern = new RegExp(`({\\s*id:\\s*"${id}",[\\s\\S]*?image:\\s*)"[^"]*?"`, '');
    const before = newContent;
    newContent = newContent.replace(pattern, `$1"${url}"`);
    if (newContent !== before) count++;
  }

  fs.writeFileSync('src/hotelsData.ts', newContent, 'utf-8');
  console.log(`\nDone! Updated ${count}/${Object.keys(updates).length} hotels with official images.`);
}

fetchOfficialImages().catch(console.error);
