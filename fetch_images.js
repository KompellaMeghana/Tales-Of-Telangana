const fs = require('fs');

async function getImageUrl(title) {
  try {
    const res = await fetch(`https://en.wikipedia.org/w/api.php?action=query&titles=${encodeURIComponent(title)}&prop=pageimages&format=json&pithumbsize=800`);
    const data = await res.json();
    const pages = data.query.pages;
    const pageId = Object.keys(pages)[0];
    if (pageId === '-1' || !pages[pageId].thumbnail) return null;
    return pages[pageId].thumbnail.source;
  } catch(e) { return null; }
}

async function search() {
  const titles = [
    'Komuravelli_Mallanna_Temple',
    'Shilparamam',
    'Sammakka_Saralamma_Jatara',
    'Nagoba_Jatara',
    'Polo_in_India',
    'Hyderabad_Literary_Festival'
  ];
  let res = {};
  for (const t of titles) {
    res[t] = await getImageUrl(t);
  }
  fs.writeFileSync('urls.json', JSON.stringify(res, null, 2));
}
search();
