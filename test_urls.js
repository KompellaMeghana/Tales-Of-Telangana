
const fs = require('fs');
const https = require('https');

async function checkUrl(url) {
  return new Promise((resolve) => {
    if (!url.startsWith('http')) {
        resolve(true); // Assume local paths like /event_bathukamma.png are fine
        return;
    }
    const req = https.get(url, (res) => {
      resolve(res.statusCode === 200 || res.statusCode === 302);
    });
    req.on('error', () => resolve(false));
    req.setTimeout(5000, () => {
      req.destroy();
      resolve(false);
    });
  });
}

const dataFile = 'c:/Users/KOMPELLA MEGHANA/OneDrive/Attachments/Desktop/ttsample/src/data.ts';
const content = fs.readFileSync(dataFile, 'utf8');

const imgRegex = /image:\s*["'](https?:\/\/[^"']+)["']/g;
let match;
const urls = [];
while ((match = imgRegex.exec(content)) !== null) {
  urls.push(match[1]);
}

console.log(`Checking ${urls.length} URLs in data.ts...`);

(async () => {
    const broken = [];
    for (const url of urls) {
        const ok = await checkUrl(url);
        if (!ok) {
            broken.push(url);
            console.log(`[BROKEN] ${url}`);
        } else {
            // console.log(`[OK] ${url}`);
        }
    }
    console.log(`Finished. Found ${broken.length} broken URLs.`);
})();
