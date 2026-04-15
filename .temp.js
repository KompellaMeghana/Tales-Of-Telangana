import https from 'https';

https.get('https://chalbanjare.com/andhra-pradesh/tourist-attraction/pushkar-ghat', { headers: { 'User-Agent': 'Mozilla/5.0' } }, (res) => {
  let data = '';
  res.on('data', d => data += d);
  res.on('end', () => {
    const match = data.match(/<img[^>]+src="([^"]+)"/g);
    console.log("Images found:");
    if (match) {
        match.forEach(m => console.log(m));
    } else {
        console.log("No img tags with src found");
    }
    
    const ogMatch = data.match(/<meta property="?og:image"? content="([^"]+)"/);
    if (ogMatch) {
       console.log("OG Image:", ogMatch[1]);
    }
  });
}).on('error', (e) => {
  console.error(e);
});
