const fs = require('fs');

let data = fs.readFileSync('src/data.ts', 'utf8');

const idsToRemove = ['p081', 'p082', 'p092', 'p098', 'p102', 'p109'];

for (const id of idsToRemove) {
  // We match from '{' up to '},' ensuring the 'id' is exactly matched inside.
  // We have to be careful with regex so it doesn't delete too much.
  const regex = new RegExp(`\\{[^{}]*?id:\\s*"${id}"[^{}]*?\\},?`, 'g');
  data = data.replace(regex, '');
}

fs.writeFileSync('src/data.ts', data);
console.log('Removed ids:', idsToRemove.join(', '));
