const fs = require('fs');
let data = fs.readFileSync('src/data.ts', 'utf8');

const regex = new RegExp('(id:\\s*"p031"[\\s\\S]*?image:\\s*)"[^"]+"', 'g');
data = data.replace(regex, (match, prefix) => {
  return prefix + '"https://thumbs.dreamstime.com/b/colourful-bangles-laad-bazaar-hyderabad-india-84523317.jpg"';
});

fs.writeFileSync('src/data.ts', data);
console.log('Set unmistakable bangle image');
