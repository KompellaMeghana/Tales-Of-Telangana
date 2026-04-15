const fs = require('fs');

let data = fs.readFileSync('src/data.ts', 'utf8');

const mapping = {
  // Srisailam Temple
  'p021': 'https://touritvirtually.com/all-tours/pilgrimages/srisailam/',
  // Nagarjunakonda Island
  'p023': 'https://3.imimg.com/data3/PS/YR/MY-3307545/nagarjunakonda-island-250x250.jpg',
  // Khammam Fort
  'p025': 'https://www.trawell.in/admin/images/upload/497306867Khammam_Fort_Main.jpg',
  // Laad Bazaar
  'p031': 'https://lookaside.instagram.com/seo/google_widget/crawler/?media_id=3682793877488129886',
  // Kakatiya Musical Garden
  'p035': 'https://warangaltourism.in/images/places-to-visit-warangal/headers/kakatiya-rock-garden-warangal-tourism-entry-fee-timings-holidays-reviews-header.jpg',
  // Kaleshwaram Temple
  'p037': 'https://hindupost.in/wp-content/uploads/2023/03/Kaleshwara-Mukteshwara-Swamy-Temple-696x391.png',
  // Vemulawada Temple
  'p043': 'https://www.trawell.in/admin/images/upload/224164711Vemulawada_RajaRajeshwara_Temple_Main.jpg',
  // Siddheswara Temple (Karimnagar)
  'p044': 'https://media-cdn.tripadvisor.com/media/photo-s/13/da/71/59/siddeswara-temple.jpg',
  // Jainath Temple
  'p046': 'https://dynamic-media-cdn.tripadvisor.com/media/photo-o/08/14/ee/b8/jainath-temple.jpg?w=900&h=900&s=1',
  // Domakonda Fort
  'p056': 'https://holaciti.com/assets/place/1767600373place.webp'
};

let matchCount = 0;
for (const [id, newUrl] of Object.entries(mapping)) {
  const regex = new RegExp(`(id:\\s*"${id}"[\\s\\S]*?image:\\s*)"[^"]+"`, 'g');
  data = data.replace(regex, (match, prefix) => {
    matchCount++;
    return prefix + `"${newUrl}"`;
  });
}

fs.writeFileSync('src/data.ts', data);
console.log('Images replaced from txt1:', matchCount);
