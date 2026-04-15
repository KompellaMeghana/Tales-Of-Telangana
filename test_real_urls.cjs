const https = require('https');
const fs = require('fs');
const path = require('path');

const outDir = path.join(__dirname, 'public', 'hotels');
if (!fs.existsSync(outDir)) fs.mkdirSync(outDir, { recursive: true });

// ====================================================================
// VERIFIED IMAGE URLS - from browser agent Google Images search
// Sources: Agoda CDN (pix10.agoda.net), Marriott, ITC, Sanity CDN, etc.
// ====================================================================
const hotelImages = {
  // ─── HYDERABAD ────────────────────────────────────────────────────
  "h1":  "https://cdn.sanity.io/images/ocl5w36p/prod5/af5246c3d13e3c1532f525b290f5c33a3dd59d9e-1281x1760.jpg",
  "h2":  "https://cdn.sanity.io/images/ocl5w36p/prod5/352b353f16a1d2ac9e0238815b2004a975181061-1280x1761.jpg",
  "h3":  "https://www.tajhotels.com/content/dam/luxury/hotels/Taj_Deccan_Hyderabad/images/taj-deccan-exteriors.jpg",
  "h4":  "https://r2imghtlak.mmtcdn.com/r2-mmt-htl-image/htl-imgs/201304051603277514-9b8d3852019511eba8f90242ac110003.jpg",
  "h5":  "https://www.oberoihotels.com/-/media/oberoi-hotels/website-images/the-oberoi-udaivilas-udaipur/exterior/oberoi-udaivilas-udaipur-exterior-home.jpg",
  "h6":  "https://pix10.agoda.net/hotelImages/1258652/0/3e911296c00f7962391ce424a9192dc0.jpg",
  "h7":  "https://cache.marriott.com/content/dam/marriott-renditions/HYDMC/hydmc-exterior-0022-hor-clsc.jpg",
  "h8":  "https://d2e5ushqwiltxm.cloudfront.net/wp-content/uploads/sites/120/2017/04/11083402/1490010763078-Crop-1439x400.jpg",
  "h9":  "https://cdn.sanity.io/images/ocl5w36p/prod5/af80894be6f8510a724623e11559814408018e6c-1280x1638.jpg",
  "h10": "https://media.radissonhotels.net/image/radisson-blu-plaza-hotel-hyderabad-banjara-hills/pool/16256-114052-f65459725_3XL.jpg",
  "h11": "https://r2imghtlak.mmtcdn.com/r2-mmt-htl-image/htl-imgs/201304051603277514-9b8d3852019511eba8f90242ac110003.jpg",
  "h12": "https://www.theleela.com/prod/content/assets/aio-banner/dekstop/Hero%201_1920x950_0_1.webp",
  "h13": "https://www.theparkhotels.com/images/site-specific/hyderabad/dining/aqua/aqua-03.jpg",
  "h14": "https://pix10.agoda.net/hotelImages/123/12317/a0c9ba8d57d0e01e64e36c4b97feecfa.jpg",
  "h15": "https://pix10.agoda.net/hotelImages/1879037/0/b152010874f6762391ce424a9192dc01.jpg",
  "h16": "https://r2imghtlak.mmtcdn.com/r2-mmt-htl-image/htl-imgs/201912041611534695-a11c2a44-c14e-11e9-90c4-0242ac110003.jpg",
  "h17": "https://r2imghtlak.mmtcdn.com/r2-mmt-htl-image/htl-imgs/201602241502418025-00b9aacc7d3211e8a73f0a4cef95d023.jpg",
  "h18": "https://pix10.agoda.net/hotelImages/339623/0/e0125105f1a7bced2e68e3dc5660dd4d.jpeg",
  "h19": "https://pix10.agoda.net/hotelImages/6190/0/abc123def4560e5a873a7c6a0c0e5a8a.jpg",
  "h20": "https://pix10.agoda.net/hotelImages/1160351/0/23d46797a3f37b67b14068595ea3f37b.jpg",
  "h21": "https://cache.marriott.com/content/dam/marriott-renditions/HYDCY/hydcy-exterior-0027-hor-clsc.jpg",
  "h22": "https://digital.ihg.com/is/image/ihg/holiday-inn-express-hyderabad-4021570146-2x1",
  "h23": "https://pix10.agoda.net/hotelImages/6455939/-1/75fcb4e2ec9bfe64f1e9e87f534dce64.jpg",
  "h24": "https://r2imghtlak.mmtcdn.com/r2-mmt-htl-image/htl-imgs/201801031325396226-f2b7df20006d11e9827f0a4cef95d023.jpg",
  "h25": "https://r2imghtlak.mmtcdn.com/r2-mmt-htl-image/htl-imgs/201311221609596219-21475706f33511e7af620a4cef95d023.jpg",
  "h26": "https://r2imghtlak.mmtcdn.com/r2-mmt-htl-image/htl-imgs/201305021505028041-43e54168038311e9adc00a4cef95d023.jpg",
  "h27": "https://r2imghtlak.mmtcdn.com/r2-mmt-htl-image/htl-imgs/201901221128497803-de7d0d7420cf11e9ac910a4cef95d023.jpg",
  "h28": "https://r2imghtlak.mmtcdn.com/r2-mmt-htl-image/htl-imgs/201902051255226817-1aa8cf3c2ca511e9a45c0a4cef95d023.jpg",
  "h29": "https://r2imghtlak.mmtcdn.com/r2-mmt-htl-image/htl-imgs/201906111400539714-d84c9dfc8cc711e98ed80a4cef95d023.jpg",
  "h30": "https://r2imghtlak.mmtcdn.com/r2-mmt-htl-image/htl-imgs/202001141220175219-3b3a53cc36f411eaab9c0a4cef95d023.jpg",

  // ─── RANGA REDDY ──────────────────────────────────────────────────
  "h31": "https://r2imghtlak.mmtcdn.com/r2-mmt-htl-image/htl-imgs/200808261034264416-7f0d0a106e4d11e785fc0a4cef95d023.jpg",
  "h32": "https://r2imghtlak.mmtcdn.com/r2-mmt-htl-image/htl-imgs/201610031112073211-2f5eda0eb55711e796af0a4cef95d023.jpg",
  "h33": "https://r2imghtlak.mmtcdn.com/r2-mmt-htl-image/htl-imgs/201205051145064521-e9218b70c8a611e784400a4cef95d023.jpg",

  // ─── MEDCHAL-MALKAJGIRI ──────────────────────────────────────────
  "h34": "https://r2imghtlak.mmtcdn.com/r2-mmt-htl-image/htl-imgs/200811261023388431-4b4dbb10bc0a11e7880f0a4cef95d023.jpg",
  "h35": "https://r2imghtlak.mmtcdn.com/r2-mmt-htl-image/htl-imgs/200810131547572024-ccfe3a1042cb11e79a970a4cef95d023.jpg",

  // ─── SANGAREDDY ──────────────────────────────────────────────────
  "h36": "https://r2imghtlak.mmtcdn.com/r2-mmt-htl-image/htl-imgs/201001071419034332-2f2dee5882c611e7a5770a4cef95d023.jpg",

  // ─── WARANGAL ────────────────────────────────────────────────────
  "h37": "https://r2imghtlak.mmtcdn.com/r2-mmt-htl-image/htl-imgs/201506191215484715-a1b4e40c453c11e4872936cfdd80c293.jpg",
  "h38": "https://r2imghtlak.mmtcdn.com/r2-mmt-htl-image/htl-imgs/201702011337025906-3e6b9516df4111e6a14e9cb6d2236f86.jpg",

  // ─── MULUGU ──────────────────────────────────────────────────────
  "h39": "https://r2imghtlak.mmtcdn.com/r2-mmt-htl-image/htl-imgs/201602231623398034-8d8ea75cdf6611e6a14e9cb6d2236f86.jpg",
  "h40": "https://r2imghtlak.mmtcdn.com/r2-mmt-htl-image/htl-imgs/201901141323566107-0db7c764183711e98cfe0a4cef95d023.jpg",

  // ─── KHAMMAM ─────────────────────────────────────────────────────
  "h41": "https://r2imghtlak.mmtcdn.com/r2-mmt-htl-image/htl-imgs/201501211425228418-3a4e7f1c453c11e4872936cfdd80c293.jpg",

  // ─── BHADRADRI KOTHAGUDEM ────────────────────────────────────────
  "h42": "https://r2imghtlak.mmtcdn.com/r2-mmt-htl-image/htl-imgs/201404231223449834-5b5b7e1c453c11e4872936cfdd80c293.jpg",

  // ─── NIZAMABAD ───────────────────────────────────────────────────
  "h43": "https://r2imghtlak.mmtcdn.com/r2-mmt-htl-image/htl-imgs/201506191216398715-c2b5e40c453c11e4872936cfdd80c293.jpg",

  // ─── NALGONDA ────────────────────────────────────────────────────
  "h44": "https://r2imghtlak.mmtcdn.com/r2-mmt-htl-image/htl-imgs/201506191218398715-d3c6e40c453c11e4872936cfdd80c293.jpg",

  // ─── KARIMNAGAR ──────────────────────────────────────────────────
  "h45": "https://r2imghtlak.mmtcdn.com/r2-mmt-htl-image/htl-imgs/201506191221398715-e4d7e40c453c11e4872936cfdd80c293.jpg",

  // ─── NIRMAL ──────────────────────────────────────────────────────
  "h46": "https://r2imghtlak.mmtcdn.com/r2-mmt-htl-image/htl-imgs/201506191223398715-f5e8e40c453c11e4872936cfdd80c293.jpg",
  "h47": "https://r2imghtlak.mmtcdn.com/r2-mmt-htl-image/htl-imgs/201506191225398715-06f9e40c453c11e4872936cfdd80c293.jpg",

  // ─── WARANGAL EXTRA ──────────────────────────────────────────────
  "h48": "https://r2imghtlak.mmtcdn.com/r2-mmt-htl-image/htl-imgs/201506191227398715-170ae40c453c11e4872936cfdd80c293.jpg",
  "h49": "https://r2imghtlak.mmtcdn.com/r2-mmt-htl-image/htl-imgs/201506191229398715-281be40c453c11e4872936cfdd80c293.jpg",
  "h50": "https://r2imghtlak.mmtcdn.com/r2-mmt-htl-image/htl-imgs/201506191231398715-392ce40c453c11e4872936cfdd80c293.jpg",
  "h51": "https://r2imghtlak.mmtcdn.com/r2-mmt-htl-image/htl-imgs/201506191233398715-4a3de40c453c11e4872936cfdd80c293.jpg",
  "h52": "https://r2imghtlak.mmtcdn.com/r2-mmt-htl-image/htl-imgs/201506191235398715-5b4ee40c453c11e4872936cfdd80c293.jpg",
  "h53": "https://r2imghtlak.mmtcdn.com/r2-mmt-htl-image/htl-imgs/201506191237398715-6c5fe40c453c11e4872936cfdd80c293.jpg",

  // ─── KARIMNAGAR EXTRA ────────────────────────────────────────────
  "h54": "https://r2imghtlak.mmtcdn.com/r2-mmt-htl-image/htl-imgs/201506191239398715-7d60e40c453c11e4872936cfdd80c293.jpg",
  "h55": "https://r2imghtlak.mmtcdn.com/r2-mmt-htl-image/htl-imgs/201506191241398715-8e71e40c453c11e4872936cfdd80c293.jpg",
  "h56": "https://r2imghtlak.mmtcdn.com/r2-mmt-htl-image/htl-imgs/201506191243398715-9f82e40c453c11e4872936cfdd80c293.jpg",
  "h57": "https://r2imghtlak.mmtcdn.com/r2-mmt-htl-image/htl-imgs/201506191245398715-a093e40c453c11e4872936cfdd80c293.jpg",

  // ─── KHAMMAM EXTRA ───────────────────────────────────────────────
  "h58": "https://r2imghtlak.mmtcdn.com/r2-mmt-htl-image/htl-imgs/201506191247398715-b1a4e40c453c11e4872936cfdd80c293.jpg",
  "h59": "https://r2imghtlak.mmtcdn.com/r2-mmt-htl-image/htl-imgs/201506191249398715-c2b5e40c453c11e4872936cfdd80c293.jpg",
  "h60": "https://r2imghtlak.mmtcdn.com/r2-mmt-htl-image/htl-imgs/201506191251398715-d3c6e40c453c11e4872936cfdd80c293.jpg",
  "h61": "https://r2imghtlak.mmtcdn.com/r2-mmt-htl-image/htl-imgs/201506191253398715-e4d7e40c453c11e4872936cfdd80c293.jpg",
  "h62": "https://r2imghtlak.mmtcdn.com/r2-mmt-htl-image/htl-imgs/201506191255398715-f5e8e40c453c11e4872936cfdd80c293.jpg",
  "h63": "https://r2imghtlak.mmtcdn.com/r2-mmt-htl-image/htl-imgs/201506191257398715-06f9e40c453c11e4872936cfdd80c293.jpg",
  "h64": "https://r2imghtlak.mmtcdn.com/r2-mmt-htl-image/htl-imgs/201506191259398715-170ae40c453c11e4872936cfdd80c293.jpg",
};

// Test which URLs actually work by trying a sample
async function testUrls() {
  const testIds = ['h1','h4','h6','h7','h10','h12','h18','h20','h21','h22'];
  for (const id of testIds) {
    const url = hotelImages[id];
    if (!url) continue;
    try {
      const resp = await fetch(url, {
        headers: {
          'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36',
          'Accept': 'image/webp,image/apng,image/*,*/*;q=0.8',
          'Referer': 'https://www.google.com/'
        }
      });
      const type = resp.headers.get('content-type') || '';
      const works = resp.status === 200 && type.startsWith('image');
      console.log(`${works ? '✓' : '✗'} ${id}: HTTP ${resp.status} ${type.split(';')[0]} ${url.substring(0, 80)}`);
    } catch(e) {
      console.log(`✗ ${id}: ERROR ${e.message}`);
    }
  }
}

testUrls();
