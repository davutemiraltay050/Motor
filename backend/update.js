const { getDb } = require('./database/db');

async function fixImages() {
    const db = await getDb();
    await db.run('UPDATE motorcycles SET image_url = "https://upload.wikimedia.org/wikipedia/commons/thumb/c/ca/Ktm_duke_390.jpg/1280px-Ktm_duke_390.jpg" WHERE brand="KTM"');
    await db.run('UPDATE motorcycles SET image_url = "https://upload.wikimedia.org/wikipedia/commons/thumb/4/4e/Royal_Enfield_Classic_350.jpg/1280px-Royal_Enfield_Classic_350.jpg" WHERE brand="Royal Enfield"');
    await db.run('UPDATE motorcycles SET image_url = "https://upload.wikimedia.org/wikipedia/commons/thumb/7/75/Honda_CRF_1000_L_Africa_Twin.jpg/1280px-Honda_CRF_1000_L_Africa_Twin.jpg" WHERE brand="Honda" AND model="Africa Twin"');
    await db.run('UPDATE motorcycles SET image_url = "https://upload.wikimedia.org/wikipedia/commons/thumb/e/e3/Yamaha_YZF-R1.jpg/1280px-Yamaha_YZF-R1.jpg" WHERE brand="Yamaha" AND model="YZF-R1"');
    console.log("Fixed missing images.");
    process.exit(0);
}
fixImages();
