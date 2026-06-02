const { getDb } = require('./database/db');

async function fetchValidImageUrl(queryStr) {
    try {
        const url = `https://en.wikipedia.org/w/api.php?action=query&prop=pageimages&generator=search&gsrsearch=${encodeURIComponent(queryStr)}&gsrlimit=1&format=json&pithumbsize=1000`;
        const res = await fetch(url, { headers: { 'User-Agent': 'MotoWeb/1.0 (https://motoweb.local)' } });
        const data = await res.json();
        
        if (data.query && data.query.pages) {
            const pages = data.query.pages;
            const pageId = Object.keys(pages)[0];
            if (pages[pageId] && pages[pageId].thumbnail) {
                return pages[pageId].thumbnail.source;
            }
        }
    } catch (e) {
        console.error("Error fetching for", queryStr, e.message);
    }
    return null;
}

async function fixAllImages() {
    console.log('Connecting to DB to refetch all images securely...');
    const db = await getDb();
    const rows = await db.all('SELECT id, brand, model FROM motorcycles');
    
    let successCount = 0;
    for (const row of rows) {
        const query = `${row.brand} ${row.model} motorcycle`;
        console.log(`Refetching image for ${query} ...`);
        
        let imgUrl = await fetchValidImageUrl(query);
        
        // Try fallback query without "motorcycle"
        if (!imgUrl) {
            imgUrl = await fetchValidImageUrl(`${row.brand} ${row.model}`);
        }
        
        if (imgUrl) {
            await db.run('UPDATE motorcycles SET image_url = ? WHERE id = ?', [imgUrl, row.id]);
            console.log(`[OK] Updated ${row.id} with ${imgUrl}`);
            successCount++;
        } else {
            console.log(`[FAIL] Could not find image for ${query}`);
            // Use a highly reliable fallback placeholder
            const fallback = 'https://images.unsplash.com/photo-1558981806-ec527fa84c39?q=80&w=1000&auto=format&fit=crop';
            await db.run('UPDATE motorcycles SET image_url = ? WHERE id = ?', [fallback, row.id]);
        }
        // sleep a bit to respect API rate limits
        await new Promise(r => setTimeout(r, 200));
    }
    
    console.log(`Done! Successfully fetched and updated ${successCount}/${rows.length} images.`);
    process.exit(0);
}

fixAllImages();
