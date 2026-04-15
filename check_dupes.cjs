const fs = require('fs');

// ── data.ts analysis ────────────────────────────────────────────────────────
const data = fs.readFileSync('./src/data.ts', 'utf8');

// Extract full place objects
const placeMatches = [...data.matchAll(/\{[\s\S]*?id:\s*['"]([^'"]+)['"][\s\S]*?(?=\n  \{|\n\];)/g)];

// Check each field
const fields = ['id', 'name', 'district', 'category', 'description', 'image', 'rating', 'entryFee', 'openHours', 'isPopular'];

console.log('=== data.ts FULL REPORT ===\n');

let missing = {};
fields.forEach(f => missing[f] = []);

// Count field occurrences per place block
const idList = [...data.matchAll(/id:\s*['"]([^'"]+)['"]/g)].map(m => m[1]);
const nameList = [...data.matchAll(/name:\s*['"]([^'"]+)['"]/g)].map(m => m[1]);
const districtList = [...data.matchAll(/district:\s*['"]([^'"]+)['"]/g)].map(m => m[1]);
const categoryList = [...data.matchAll(/category:\s*['"]([^'"]+)['"]/g)].map(m => m[1]);
const ratingList = [...data.matchAll(/rating:\s*([\d.]+)/g)].map(m => parseFloat(m[1]));
const imageList = [...data.matchAll(/image:\s*['"]([^'"]+)['"]/g)].map(m => m[1]);
const isPopularList = [...data.matchAll(/isPopular:\s*(true|false)/g)].map(m => m[1]);

console.log(`Total places: ${idList.length}`);
console.log(`Names count: ${nameList.length}`);
console.log(`Districts count: ${districtList.length}`);  
console.log(`Categories count: ${categoryList.length}`);
console.log(`Ratings count: ${ratingList.length}`);
console.log(`Images count: ${imageList.length}`);
console.log(`isPopular count: ${isPopularList.length}`);

// Unique districts
const uniqueDistricts = [...new Set(districtList)];
console.log(`\nDistricts covered (${uniqueDistricts.length}): ${uniqueDistricts.join(', ')}`);

// Unique categories
const uniqueCats = [...new Set(categoryList)];
console.log(`\nCategories (${uniqueCats.length}): ${uniqueCats.join(', ')}`);
console.log(`Category breakdown:`);
uniqueCats.forEach(c => {
  console.log(`  ${c}: ${categoryList.filter(x => x === c).length} places`);
});

// Rating stats
const avgRating = (ratingList.reduce((a,b)=>a+b,0)/ratingList.length).toFixed(2);
const minRating = Math.min(...ratingList);
const maxRating = Math.max(...ratingList);
console.log(`\nRating stats: avg=${avgRating}, min=${minRating}, max=${maxRating}`);

// Low-rated places (below 4.0)
const lowRated = nameList.filter((n,i) => ratingList[i] < 4.0);
console.log(`Low rated (<4.0): ${lowRated.length ? lowRated.join(', ') : 'None'}`);

// Popular places
const popularCount = isPopularList.filter(x => x === 'true').length;
console.log(`\nPopular places: ${popularCount}`);

// Check for Wikipedia/placeholder images
const wikiImages = imageList.filter(img => img.includes('wikimedia') || img.includes('wikipedia'));
const unsplashImages = imageList.filter(img => img.includes('unsplash'));
const placeHolderImages = imageList.filter(img => img.includes('placehold'));
console.log(`\nImage sources:`);
console.log(`  Wikimedia: ${wikiImages.length}`);
console.log(`  Unsplash: ${unsplashImages.length}`);
console.log(`  Placeholder: ${placeHolderImages.length}`);
console.log(`  Other/CDN: ${imageList.length - wikiImages.length - unsplashImages.length - placeHolderImages.length}`);

// Check districts not covered (from known Telangana districts)
const knownDistricts = [
  'Hyderabad','Rangareddy','Medchal-Malkajgiri','Sangareddy','Vikarabad','Medak',
  'Nizamabad','Kamareddy','Nirmal','Adilabad','Kumuram Bheem','Mancherial','Peddapalli',
  'Jayashankar Bhupalpally','Mulugu','Bhadradri Kothagudem','Khammam','Nalgonda',
  'Suryapet','Yadadri Bhuvanagiri','Bhongir','Warangal','Hanamkonda','Jangaon',
  'Mahabubabad','Karimnagar','Rajanna Sircilla','Jagtial','Siddipet','Nagarkurnool',
  'Wanaparthy','Gadwal','Mahabubnagar'
];
const missingDistricts = knownDistricts.filter(d => !uniqueDistricts.some(ud => ud.toLowerCase().includes(d.toLowerCase().split(' ')[0])));
console.log(`\nDistricts with NO places: ${missingDistricts.join(', ')}`);

// ── hotelsData.ts analysis ─────────────────────────────────────────────────
const hotelsData = fs.readFileSync('./src/hotelsData.ts', 'utf8');
const hotelIds = [...hotelsData.matchAll(/id:\s*(\d+)/g)].map(m => parseInt(m[1]));
const hotelNames = [...hotelsData.matchAll(/(?<!"name":)\s*name:\s*['"]([^'"]{5,})['"]/g)].map(m => m[1]);
const hotelDistricts = [...hotelsData.matchAll(/district:\s*['"]([^'"]+)['"]/g)].map(m => m[1]);

console.log('\n=== hotelsData.ts REPORT ===');
console.log(`Total hotel entries: ${hotelIds.length}`);
const uniqueHotelDistricts = [...new Set(hotelDistricts)];
console.log(`Hotel districts (${uniqueHotelDistricts.length}): ${uniqueHotelDistricts.join(', ')}`);
