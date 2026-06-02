const { getDb } = require('./database/db');

async function fixImages() {
    const db = await getDb();
    const rows = await db.all('SELECT id, image_url FROM motorcycles');
    
    for (const row of rows) {
        if (row.image_url && row.image_url.includes('/thumb/')) {
            const parts = row.image_url.split('/');
            parts.pop(); // remove the trailing /1280px-something.jpg
            const newUrl = parts.join('/').replace('/thumb/', '/');
            await db.run('UPDATE motorcycles SET image_url = ? WHERE id = ?', [newUrl, row.id]);
        }
    }
    console.log("All Wikipedia image URLs fixed!");
    process.exit(0);
}
fixImages();
