import fs from 'fs';

const dataFile = 'src/data.ts';
let fileContent = fs.readFileSync(dataFile, 'utf-8');

const mappings = {
    'Birla Mandir': 'Birla_Mandir,_Hyderabad',
    'Khammam Fort': 'Khammam_Fort',
    'Pocharam Lake': 'Pocharam_Wildlife_Sanctuary',
    'Nirmal Toys Market': 'Nirmal_toys_and_craft',
    'Kakatiya Musical Garden': 'Kakatiya_Musical_Garden',
    'Kaleshwaram Temple': 'Kaleshwara_Mukteswara_Swamy_Temple',
    'Mecca Masjid': 'Makkah_Masjid,_Hyderabad',
    'Pochampally Ikat Village': 'Bhoodan_Pochampally',
    'Hyderabadi Biryani Trail': 'Hyderabadi_biryani',
    'Nagarjunakonda Island': 'Nagarjunakonda'
};

async function fetchWikiImage(title) {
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

const manualFallbacks = {
    'Kothagudem Tribal Art Village': 'https://images.unsplash.com/photo-1549221516-728b7cd22dc8?auto=format&fit=crop&q=80&w=1200',
    'Kakatiya Musical Garden': 'https://images.unsplash.com/photo-1587428842419-48206132e0bc?auto=format&fit=crop&q=80&w=1200' 
};

(async () => {
    for (const placeName of Object.keys(mappings)) {
        let img = await fetchWikiImage(mappings[placeName]);
        if (!img && manualFallbacks[placeName]) {
            img = manualFallbacks[placeName];
        }
        if (img) {
             const regex = new RegExp(`(name:\\s*"${placeName}"[\\s\\S]*?image:\\s*")([^"]+)(")`, 'm');
             fileContent = fileContent.replace(regex, `$1${img}$3`);
             console.log(`Updated ${placeName}: ${img}`);
        } else {
             console.log(`Failed to find image for ${placeName}`);
        }
    }
    
    // Also apply manual fallbacks directly
    for (const [placeName, img] of Object.entries(manualFallbacks)) {
         const regex = new RegExp(`(name:\\s*"${placeName}"[\\s\\S]*?image:\\s*")([^"]+)(")`, 'm');
         fileContent = fileContent.replace(regex, `$1${img}$3`);
    }

    fs.writeFileSync(dataFile, fileContent);
    console.log("Done.");
})();
