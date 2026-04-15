const https = require('https');

https.get('https://www.booking.com/searchresults.html?ss=Taj+Falaknuma+Palace+Hyderabad', {
  headers: {
    'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36'
  }
}, (res) => {
  let data = '';
  res.on('data', c => data += c);
  res.on('end', () => {
    // console.log(data.substring(0, 500));
    const urls = data.match(/https:\/\/cf\.bstatic\.com\/xdata\/images\/hotel\/[^\"]+/g);
    if(urls) {
        // filter out small icons like square60
        const hq = urls.filter(u => u.includes('max') || !u.includes('square'));
        console.log("Images found:", [...new Set(hq)].slice(0, 5));
    } else {
        console.log("No images found in HTML.");
    }
  });
}).on('error', console.error);
