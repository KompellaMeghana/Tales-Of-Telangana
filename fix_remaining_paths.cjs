const fs = require('fs');
const path = require('path');

const outDir = path.join(__dirname, 'public', 'hotels');
let content = fs.readFileSync('src/hotelsData.ts', 'utf-8');
let replaceCount = 0;

// Get all hotel IDs from the data
const idMatches = [...content.matchAll(/id:\s*"(h\d+)"/g)];
console.log(`Found ${idMatches.length} hotel IDs`);

for (const [_, id] of idMatches) {
  const filepath = path.join(outDir, `${id}.jpg`);
  const localPath = `/hotels/${id}.jpg`;
  
  if (fs.existsSync(filepath) && fs.statSync(filepath).size > 3000) {
    // Check if already using local path
    if (content.includes(`image: "${localPath}"`)) continue;
    
    const regex = new RegExp(`(id:\\s*"${id}"[\\s\\S]*?image:\\s*)"[^"]*"`, '');
    const before = content;
    content = content.replace(regex, `$1"${localPath}"`);
    if (content !== before) {
      replaceCount++;
      console.log(`✓ ${id} -> ${localPath}`);
    }
  } else {
    console.log(`✗ ${id} - no local image found`);
  }
}

fs.writeFileSync('src/hotelsData.ts', content, 'utf-8');
console.log(`\nUpdated ${replaceCount} image paths to local files.`);
