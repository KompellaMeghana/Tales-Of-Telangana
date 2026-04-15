const https = require('https');

// Test if MMT CDN URLs are downloadable
const testUrls = [
  "https://r1imghtlak.mmtcdn.com/3e3c62a6453d11e4872936cfdd80c293.jfif",
  "https://r1imghtlak.mmtcdn.com/0df26526be9c11e784400a4cef95d023.jpg",
  "https://r1imghtlak.mmtcdn.com/ecfa76d4791a11e7ba250a4cef95d023.jpg",
];

for (const url of testUrls) {
  https.get(url, {
    headers: {
      'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36',
      'Referer': 'https://www.makemytrip.com/',
    },
    timeout: 10000
  }, (res) => {
    console.log(`${res.statusCode} | ${res.headers['content-type']} | ${url.substring(0, 80)}`);
    res.resume();
  }).on('error', (e) => console.log(`ERROR | ${e.message} | ${url}`));
}
