const fs = require('fs');
let data = fs.readFileSync('src/data.ts', 'utf8');

const mapping = {
  // Nirmal Toys Market
  'p026': 'https://curlytales.com/wp-content/uploads/2023/11/nirmal-1280x720.jpg',
  // Narayanpet Handloom Sarees
  'p073': 'https://shop.gaatha.com/image/catalog/Poodur-Shrinivas/15_02_2024/09-narayanpet-cotton-saree-(7).jpg',
  // Nirmal Steel Furniture Market
  'p102': 'https://tiimg.tistatic.com/fp/0/127/nirmal-sofa-set-painted-282.jpg',
  // Medaram Jatara Site
  'p027': 'https://medaramjathara.com/assets/img/home/day-2-bg-overlay.jpg',
  // Sammakka Saralamma Jatara Spot
  'p098': 'https://hellohyderabad.org/wp-content/uploads/2026/01/tnm_import_sites_default_files_Medaram_Jatara_Facebook.jpg',
  // Hyderabadi Biryani Trail
  'p030': 'https://th-i.thgim.com/public/incoming/73nup2/article70619271.ece/alternates/FREE_1200/Mutton%20Biriani.JPG',
  // Laad Bazaar
  'p031': 'https://lookaside.instagram.com/seo/google_widget/crawler/?media_id=3682793877488129886',
  // Nizam's Museum (Purani Haveli)
  'p038': 'https://ghumakkadi.com/media/the-nizams-museum-hyderabad_39379_600x400.webp',
  // Mahabubabad Fort
  'p081': 'https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEhvEgpVacjMb2BXV7Do-5uor3SX7mmG15j2yB3-MyJJ2DzdBNFsHgref3jYNC1Oc6Cv63X8DrIJa1-J6FVNFO_r120CZ4gX7zTIFsPnp40Od6CHHp5lfsH1wrYf0SQApStUOrRnOA4tttQ/s1600/golkonda-fort.jpg',
  // Vikarabad Fort
  'p092': 'https://content.jdmagicbox.com/comp/bidar/r5/9999p8482.8482.180531135740.d5r5/catalogue/bidar-fort-udgir-road-bidar-bidar-ehog381a2e.jpg',
  // Nalgonda Fort
  'p110': 'https://cms.tgtdc.in/fetch?payload=f0ccbfda-1529-4c4d-acef-3ca036ed6455.jpg',
  // Spanish Mosque
  'p115': 'https://s7ap1.scene7.com/is/image/incredibleindia/spanish-mosque-hyderabad-secunderabad-telangana-3-copy-attr-hero?qlt=82&ts=1742161395262',
  // Jainath Temple
  'p046': 'https://upload.wikimedia.org/wikipedia/commons/b/b1/Jainath_Temple_Entrance.jpg',
  // Huzurnagar Temple Complex
  'p111': 'https://dynamic-media-cdn.tripadvisor.com/media/photo-o/19/73/0a/74/temple.jpg?w=400&h=-1&s=1',
  // Sri Rama Sagar Project
  'p060': 'https://indiano.travel/wp-content/uploads/2022/06/White-Slate-Grey-Company-Dynamic-Neons-Company-Website-1590-%C3%97-1050-px-1060-%C3%97-700-px-1060-%C3%97-700-px-1590-%C3%97-1050-px-1060-%C3%97-700-px-1590-%C3%97-1050-px-1590-%C3%97-1050-px-1060-%C3%97-700-px-1060-%C3%97-700-px-1590-%C3%97-3-1.jpg',
  // Kotepally Reservoir
  'p070': 'https://lookaside.fbsbx.com/lookaside/crawler/media/?media_id=349822425181653',
  // Kondapochamma Sagar Reservoir
  'p091': 'https://r2.community.samsung.com/t5/image/serverpage/image-id/3564850i7602DFD9F8B3B73C/image-size/large?v=v2&px=999',
  // Somasila Reservoir
  'p097': 'https://assets.thehansindia.com/h-upload/2025/09/22/1587329-somasila.webp',
  // Komaram Bheem Reserve Forest
  'p074': 'https://upload.wikimedia.org/wikipedia/commons/4/48/Kawal_tiger_reserve.jpg',
  // Jannaram Wildlife Sanctuary
  'p075': 'https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEhUBp_prIiQo_etu-LjHDBsXEAAgzVAxSG1R8MSc9bBNJjq9Ohcf0VPF5SJqzfYN70j2AsewJMWk6N2lqR6ZXw96n4bdgyozNFs6aLKklHdjCcLRsznHNsnh9wooLerXOBJwD5McdJ0TXQ/w1200-h630-p-k-no-nu/kawal-wildlife-sanctuary.jpg',
  // Manjeera Wildlife Sanctuary
  'p089': 'https://upload.wikimedia.org/wikipedia/commons/2/24/Migratory_Birds_Manjira_Wildlife_Sanctuary.JPG',
  // Krishna Wildlife Sanctuary
  'p109': 'https://image.telanganatoday.com/wp-content/uploads/2024/02/wild_V_jpg--442x260-4g.webp?sw=412&dsz=442x260&iw=392&p=false&r=2.625',
  // Kinnera Waterfall (and Kinnerasani Wildlife Sanctuary)
  'p057': 'https://dynamic-media-cdn.tripadvisor.com/media/photo-o/0c/0b/1c/e0/kinnerasani-dam.jpg?w=900&h=500&s=1',
  'p082': 'https://dynamic-media-cdn.tripadvisor.com/media/photo-o/0c/0b/1c/e0/kinnerasani-dam.jpg?w=900&h=500&s=1'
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
console.log('Images replaced:', matchCount);
