import fs from 'fs';
import https from 'https';
import path from 'path';

const dataFile = 'src/data.ts';
let fileContent = fs.readFileSync(dataFile, 'utf-8');

const placesToFix = {
    'Birla Mandir': { wiki: 'Birla_Mandir,_Hyderabad' },
    'Khammam Fort': { wiki: 'Khammam_Fort' },
    'Pocharam Lake': { wiki: 'Pocharam_Wildlife_Sanctuary' },
    'Nirmal Toys Market': { wiki: 'Nirmal_toys_and_craft' },
    'Kakatiya Musical Garden': { unsplash: 'https://images.unsplash.com/photo-1587428842419-48206132e0bc?auto=format&fit=crop&q=80&w=1200' },
    'Kaleshwaram Temple': { wiki: 'Kaleshwara_Mukteswara_Swamy_Temple' },
    'Mecca Masjid': { wiki: 'Makkah_Masjid,_Hyderabad' },
    'Kothagudem Tribal Art Village': { unsplash: 'https://images.unsplash.com/photo-1549221516-728b7cd22dc8?auto=format&fit=crop&q=80&w=1200' },
    'Pochampally Ikat Village': { wiki: 'Bhoodan_Pochampally' },
    'Hyderabadi Biryani Trail': { wiki: 'Hyderabadi_biryani' },
    'Nagarjunakonda Island': { wiki: 'Nagarjunakonda' },
    'Sanghi Temple': { wiki: 'Sanghi_Temple' },
    'Ananthagiri Hills': { wiki: 'Ananthagiri_Hills' },
    'Bhongir Fort': { wiki: 'Bhongir_Fort' }
};

const downloadImage = (url, filepath) => {
    return new Promise((resolve, reject) => {
        const file = fs.createWriteStream(filepath);
        const options = { headers: { 'User-Agent': 'TalesApp/1.0 (test@example.com)' } };
        
        let protocol = url.startsWith('https') ? https : require('http');
        protocol.get(url, options, (response) => {
            if (response.statusCode === 301 || response.statusCode === 302) {
                return downloadImage(response.headers.location, filepath).then(resolve).catch(reject);
            }
            if (response.statusCode !== 200) {
                return reject(new Error(`Status ${response.statusCode}`));
            }
            response.pipe(file);
            file.on('finish', () => {
                file.close(resolve);
            });
        }).on('error', (err) => {
            fs.unlink(filepath, () => {});
            reject(err);
        });
    });
};

async function fetchWikiImageInfo(title) {
    try {
        const response = await fetch(`https://en.wikipedia.org/api/rest_v1/page/summary/${encodeURIComponent(title)}`, {
            headers: { 'User-Agent': 'TalesApp/1.0 (test@example.com)' }
        });
        if (response.ok) {
            const data = await response.json();
            if (data.originalimage && data.originalimage.source) return data.originalimage.source;
            if (data.thumbnail && data.thumbnail.source) return data.thumbnail.source;
        }
    } catch (e) {}
    return null;
}

(async () => {
    for (const [placeName, config] of Object.entries(placesToFix)) {
        let imgUrl = config.unsplash;
        
        if (config.wiki) {
            imgUrl = await fetchWikiImageInfo(config.wiki);
        }
        
        if (imgUrl) {
             const filename = placeName.replace(/[^a-z0-9]/gi, '_').toLowerCase() + '.jpg';
             const filepath = path.join('public', 'places', filename);
             
             try {
                 await downloadImage(imgUrl, filepath);
                 console.log(`Downloaded ${placeName}`);
                 
                 // Replace in data.ts
                 const regex = new RegExp(`(name:\\s*"${placeName}"[\\s\\S]*?image:\\s*")([^"]+)(")`, 'm');
                 fileContent = fileContent.replace(regex, `$1/places/${filename}$3`);
             } catch (e) {
                 console.error(`Failed to download ${imgUrl} for ${placeName}`, e.message);
             }
        } else {
             console.log(`Could not resolve URL for ${placeName}`);
        }
    }

    fs.writeFileSync(dataFile, fileContent);
    console.log("data.ts updated and images saved locally.");
})();
