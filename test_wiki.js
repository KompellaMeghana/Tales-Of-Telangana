import fs from 'fs';
import https from 'https';

const getWikiImage = (query) => {
    return new Promise((resolve) => {
        const url = `https://en.wikipedia.org/w/api.php?action=query&prop=pageimages&format=json&piprop=original&titles=${encodeURIComponent(query)}`;
        https.get(url, (res) => {
            let data = '';
            res.on('data', chunk => data += chunk);
            res.on('end', () => {
                const parsed = JSON.parse(data);
                const pages = parsed.query.pages;
                const pageId = Object.keys(pages)[0];
                if (pageId !== "-1" && pages[pageId].original) {
                    resolve(pages[pageId].original.source);
                } else {
                    resolve(null);
                }
            });
        }).on('error', () => resolve(null));
    });
};

(async () => {
    console.log("Charminar: ", await getWikiImage("Charminar"));
    console.log("Golconda Fort: ", await getWikiImage("Golconda Fort"));
    console.log("Hussain Sagar: ", await getWikiImage("Hussain Sagar"));
})();
