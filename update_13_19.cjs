const fs = require('fs');

const txtLines = fs.readFileSync('txt', 'utf8').split('\n');

let b64 = '';
let kawal = 'https://kawaltiger.com/';

for (const line of txtLines) {
  if (line.startsWith('13.')) {
    b64 = line.substring(3).trim();
  }
}

let data = fs.readFileSync('src/data.ts', 'utf8');

// replace p046 (13. Jainath Temple)
const regex46 = new RegExp('(id:\\s*"p046"[\\s\\S]*?image:\\s*)"[^"]+"', 'g');
data = data.replace(regex46, (match, prefix) => {
  return prefix + '"' + b64 + '"';
});

// replace p074 (19. kawaltiger.com)
const regex74 = new RegExp('(id:\\s*"p074"[\\s\\S]*?image:\\s*)"[^"]+"', 'g');
data = data.replace(regex74, (match, prefix) => {
  return prefix + '"' + kawal + '"';
});

fs.writeFileSync('src/data.ts', data);
console.log("Updated 13 and 19");
