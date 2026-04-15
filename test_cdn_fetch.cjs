const fs = require('fs');

async function testFetch() {
    const urls = [
        "https://cf.bstatic.com/xdata/images/hotel/max1024x768/31753107.jpg",
        "https://dynamic-media-cdn.tripadvisor.com/media/photo-o/18/38/02/4f/celebrity-resort.jpg?w=700&h=-1&s=1"
    ];

    for (const url of urls) {
        console.log("Fetching: " + url);
        try {
            const resp = await fetch(url, {
                headers: {
                    'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36',
                    'Accept': 'text/html,application/xhtml+xml,application/xml;q=0.9,image/avif,image/webp,*/*;q=0.8',
                    'Accept-Language': 'en-US,en;q=0.5'
                }
            });
            console.log(`Status: ${resp.status} - Content Type: ${resp.headers.get('content-type')}`);
            if (resp.status === 200) {
                const buffer = await resp.arrayBuffer();
                console.log(`Downloaded ${buffer.byteLength} bytes.`);
            }
        } catch (e) {
            console.error("Error", e);
        }
    }
}
testFetch();
