const https = require('https');

function searchBingImages(query) {
  return new Promise((resolve, reject) => {
    https.get(`https://www.bing.com/images/search?q=${encodeURIComponent(query)}&form=HDRSC3`, {
      headers: {
        'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36',
        'Accept-Language': 'en-US,en;q=0.9',
      }
    }, (res) => {
      let data = '';
      res.on('data', c => data += c);
      res.on('end', () => {
        // Bing stores the image URL in murl inside a JSON block: m="{...\"murl\":\"https://...\"...}"
        const match = data.match(/"murl":"(https:\/\/[^"]+)"/);
        if(match && match[1]) {
            resolve(match[1]);
        } else {
            resolve(null);
        }
      });
    }).on('error', reject);
  });
}

searchBingImages('Taj Falaknuma Palace hotel exterior').then(url => console.log('Found:', url));
