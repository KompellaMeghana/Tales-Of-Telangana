
const fs = require('fs');
const https = require('https');

async function checkUrl(url) {
  return new Promise((resolve) => {
    if (!url.startsWith('http')) {
        resolve(true); 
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

const eventsFile = 'c:/Users/KOMPELLA MEGHANA/OneDrive/Attachments/Desktop/ttsample/src/pages/EventsPage.tsx';
const content = fs.readFileSync(eventsFile, 'utf8');

const imgRegex = /image:\s*["'](https?:\/\/[^"']+)["']/g;
let match;
const urls = [];
while ((match = imgRegex.exec(content)) !== null) {
  urls.push(match[1]);
}

console.log(`Checking URLs in EventsPage.tsx...`);

(async () => {
    for (const url of urls) {
        const ok = await checkUrl(url);
        if (!ok) {
            console.log(`[BROKEN] ${url}`);
        } else {
            console.log(`[OK] ${url}`);
        }
    }
})();
