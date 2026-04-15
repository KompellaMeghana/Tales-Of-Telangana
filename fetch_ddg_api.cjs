const { image_search } = require('duckduckgo-images-api');
const fs = require('fs');

async function fetchOfficialImagesAPI() {
    console.log("Reading hotels data...");
    const fileContent = fs.readFileSync('src/hotelsData.ts', 'utf-8');
    const hotelMatches = [...fileContent.matchAll(/{\s*id:\s*"([^"]+)",\s*name:\s*"([^"]+)",\s*district:\s*"([^"]+)"/g)];

    let newContent = fileContent;
    let successCount = 0;

    console.log(`Searching DuckDuckGo API for ${hotelMatches.length} hotels...`);

    for (let i = 0; i < hotelMatches.length; i++) {
        const [_, id, name, district] = hotelMatches[i];
        const query = `${name} hotel ${district} official`;

        process.stdout.write(`[${i+1}/${hotelMatches.length}] ${name}... `);

        try {
            const results = await image_search({ query, moderate: true, retries: 2, iterations: 1 });
            if (results && results.length > 0) {
                // Filter out fake logos, small icons, get high quality exterior photo if possible
                const bestImage = results.find(img => img.width > 500 && img.height > 300) || results[0];
                const finalUrl = bestImage.image;
                
                // Replace in content
                const pattern = new RegExp(`({\\s*id:\\s*"${id}",[\\s\\S]*?image:\\s*)"[^"]*?"`, '');
                const before = newContent;
                newContent = newContent.replace(pattern, `$1"${finalUrl}"`);
                
                if (newContent !== before) {
                    successCount++;
                    console.log(`✓ Got: ${finalUrl.substring(0, 70)}`);
                } else {
                    console.log(`⚠ Regex replace failed`);
                }
            } else {
                console.log(`✗ No results`);
            }
        } catch (err) {
            console.log(`✗ Error: ${err.message}`);
        }
        
        // Wait briefly to avoid rate limits
        await new Promise(r => setTimeout(r, 1500));
    }

    fs.writeFileSync('src/hotelsData.ts', newContent, 'utf-8');
    console.log(`\nDone! Successfully updated ${successCount} hotels with official images.`);
}

fetchOfficialImagesAPI().catch(console.error);
