import fs from 'fs';

const dataFile = 'src/data.ts';
let content = fs.readFileSync(dataFile, 'utf8');

const patches = {
  'Birla Mandir': 'https://upload.wikimedia.org/wikipedia/commons/thumb/b/bc/Birla_Mandir%2C_Hyderabad.png/800px-Birla_Mandir%2C_Hyderabad.png',
  'Khammam Fort': 'https://upload.wikimedia.org/wikipedia/commons/thumb/4/4e/Khammam_Fort_1.jpg/800px-Khammam_Fort_1.jpg',
  'Nirmal Toys Market': 'https://upload.wikimedia.org/wikipedia/commons/thumb/5/52/Nirmal_toys_01.jpg/800px-Nirmal_toys_01.jpg',
  'Pocharam Lake': 'https://upload.wikimedia.org/wikipedia/commons/thumb/2/25/Pocharam_lake.jpg/800px-Pocharam_lake.jpg',
  'Kakatiya Musical Garden': 'https://images.unsplash.com/photo-1587428842419-48206132e0bc?auto=format&fit=crop&q=80&w=1200',
  'Kaleshwaram Temple': 'https://upload.wikimedia.org/wikipedia/commons/thumb/6/62/Kaleshwara_Mukteswara_Swamy_Temple.jpg/800px-Kaleshwara_Mukteswara_Swamy_Temple.jpg',
  'Mecca Masjid': 'https://upload.wikimedia.org/wikipedia/commons/thumb/f/fb/Mecca_Masjid%2C_Hyderabad.jpg/800px-Mecca_Masjid%2C_Hyderabad.jpg',
  'Kothagudem Tribal Art Village': 'https://images.unsplash.com/photo-1549221516-728b7cd22dc8?auto=format&fit=crop&q=80&w=1200',
  'Pochampally Ikat Village': 'https://upload.wikimedia.org/wikipedia/commons/thumb/5/53/Pochampally_saree_Weaving.jpg/800px-Pochampally_saree_Weaving.jpg',
  'Nagarjunakonda Island': 'https://upload.wikimedia.org/wikipedia/commons/thumb/e/ec/Nagarjunakonda_Island_Museum_02.jpg/800px-Nagarjunakonda_Island_Museum_02.jpg'
};

for (const [name, url] of Object.entries(patches)) {
    const regex = new RegExp(`(name:\\s*"${name}"[\\s\\S]*?image:\\s*")([^"]+)(")`, 'm');
    content = content.replace(regex, `$1${url}$3`);
}

fs.writeFileSync(dataFile, content);
console.log('Fixed URLs directly in data.ts');
