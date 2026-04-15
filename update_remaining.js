import fs from 'fs';

const dataFile = 'src/data.ts';
let fileContent = fs.readFileSync(dataFile, 'utf-8');

const patches = {
    'Pocharam Lake': 'https://upload.wikimedia.org/wikipedia/commons/2/25/Pocharam_lake.jpg',
    'Nagarjunakonda Island': 'https://upload.wikimedia.org/wikipedia/commons/e/ec/Nagarjunakonda_Island_Museum_02.jpg',
    'Hyderabadi Biryani Trail': 'https://upload.wikimedia.org/wikipedia/commons/4/48/India_Hyderabad_Hyderabadi_Biryani.jpg',
    'Pochampally Ikat Village': 'https://upload.wikimedia.org/wikipedia/commons/5/53/Pochampally_saree_Weaving.jpg',
    'Kakatiya Musical Garden': 'https://upload.wikimedia.org/wikipedia/commons/f/ff/Musical_Garden_Warangal.jpg',
    'Kothagudem Tribal Art Village': 'https://upload.wikimedia.org/wikipedia/commons/3/30/Koya_Dance.JPG',
    'Mecca Masjid': 'https://upload.wikimedia.org/wikipedia/commons/6/69/Mecca_Masjid_Hyderabad.jpg'
};

for (const [name, url] of Object.entries(patches)) {
     const placeRegex = new RegExp(`(name:\\s*"${name}"[\\s\\S]*?image:\\s*")([^"]+)(")`, 'm');
     fileContent = fileContent.replace(placeRegex, `$1${url}$3`);
}

fs.writeFileSync(dataFile, fileContent);
console.log("Remaining images patched.");
