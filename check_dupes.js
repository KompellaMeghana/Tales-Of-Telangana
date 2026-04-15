const fs = require('fs');
const content = fs.readFileSync('./src/data.ts', 'utf8');

// Extract IDs
const idMatches = content.match(/id:\s*['"]([^'"]+)['"]/g) || [];
const ids = idMatches.map(m => m.replace(/id:\s*['"]/, '').replace(/['"]$/, ''));
const dupeIds = ids.filter((id, i) => ids.indexOf(id) !== i);
console.log('Duplicate IDs in data.ts:', dupeIds.length ? dupeIds : 'None');

// Extract names
const nameMatches = content.match(/name:\s*['"]([^'"]+)['"]/g) || [];
const names = nameMatches.map(m => m.replace(/name:\s*['"]/, '').replace(/['"]$/, ''));
const dupeNames = names.filter((n, i) => names.indexOf(n) !== i);
console.log('Duplicate names in data.ts:', dupeNames.length ? dupeNames.slice(0, 30) : 'None');

// Check hotelsData
const hotelsContent = fs.readFileSync('./src/hotelsData.ts', 'utf8');
const hotelNameMatches = hotelsContent.match(/name:\s*['"]([^'"]+)['"]/g) || [];
const hotelNames = hotelNameMatches.map(m => m.replace(/name:\s*['"]/, '').replace(/['"]$/, ''));
const dupeHotelNames = hotelNames.filter((n, i) => hotelNames.indexOf(n) !== i);
console.log('Duplicate hotel names in hotelsData.ts:', dupeHotelNames.length ? dupeHotelNames : 'None');
