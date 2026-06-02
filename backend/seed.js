const { getDb } = require('./database/db');

const bikes = [
    { brand: 'Yamaha', model: 'MT-07', year: 2024, cc: 689, hp: 73, fuel_consumption: 4.2, weight: 184, top_speed: 214, price: 350000, imgKey: 'Yamaha_MT-07' },
    { brand: 'Honda', model: 'CBR600RR', year: 2023, cc: 599, hp: 119, fuel_consumption: 5.5, weight: 194, top_speed: 250, price: 480000, imgKey: 'Honda_CBR600RR' },
    { brand: 'Kawasaki', model: 'Ninja 400', year: 2023, cc: 399, hp: 45, fuel_consumption: 3.8, weight: 168, top_speed: 190, price: 220000, imgKey: 'Kawasaki_Ninja_400' },
    { brand: 'Ducati', model: 'Panigale V4', year: 2024, cc: 1103, hp: 214, fuel_consumption: 7.6, weight: 198, top_speed: 299, price: 1200000, imgKey: 'Ducati_Panigale_V4' },
    { brand: 'KTM', model: '390 Duke', year: 2024, cc: 373, hp: 44, fuel_consumption: 3.4, weight: 165, top_speed: 160, price: 250000, imgKey: 'KTM_390_Duke' },
    { brand: 'Suzuki', model: 'Hayabusa', year: 2023, cc: 1340, hp: 190, fuel_consumption: 6.7, weight: 264, top_speed: 299, price: 850000, imgKey: 'Suzuki_Hayabusa' },
    { brand: 'BMW', model: 'S 1000 RR', year: 2024, cc: 999, hp: 210, fuel_consumption: 6.4, weight: 197, top_speed: 299, price: 1100000, imgKey: 'BMW_S1000RR' },
    { brand: 'Triumph', model: 'Street Triple', year: 2023, cc: 765, hp: 121, fuel_consumption: 5.2, weight: 189, top_speed: 240, price: 450000, imgKey: 'Triumph_Street_Triple' },
    { brand: 'Royal Enfield', model: 'Classic 350', year: 2023, cc: 349, hp: 20, fuel_consumption: 2.8, weight: 195, top_speed: 115, price: 150000, imgKey: 'Royal_Enfield_Classic_350' },
    { brand: 'Bajaj', model: 'Pulsar RS200', year: 2023, cc: 199, hp: 24, fuel_consumption: 2.9, weight: 166, top_speed: 141, price: 140000, imgKey: 'Bajaj_Pulsar' },
    { brand: 'Honda', model: 'Africa Twin', year: 2024, cc: 1084, hp: 101, fuel_consumption: 4.9, weight: 226, top_speed: 200, price: 650000, imgKey: 'Honda_CRF1100L_Africa_Twin' },
    { brand: 'Yamaha', model: 'YZF-R1', year: 2023, cc: 998, hp: 200, fuel_consumption: 7.2, weight: 201, top_speed: 299, price: 950000, imgKey: 'Yamaha_YZF-R1' }
];

async function fetchImage(title) {
    try {
        const res = await fetch(`https://en.wikipedia.org/w/api.php?action=query&titles=${title}&prop=pageimages&format=json&pithumbsize=800`);
        const data = await res.json();
        const pages = data.query.pages;
        const pageId = Object.keys(pages)[0];
        if (pageId && pages[pageId].thumbnail) {
            return pages[pageId].thumbnail.source;
        }
    } catch (e) {
        console.error("Error fetching for", title);
    }
    // Fallback known image
    return "https://cdn.pixabay.com/photo/2016/04/07/06/53/bmw-1313343_1280.jpg"; 
}

async function runSeed() {
    console.log('Connecting to DB...');
    const db = await getDb();
    
    console.log('Clearing old motorcycles...');
    await db.run('DELETE FROM motorcycles');
    // Also reset auto-increment if needed (optional)
    await db.run('DELETE FROM sqlite_sequence WHERE name="motorcycles"');
    
    for (const bike of bikes) {
        console.log(`Fetching image for ${bike.brand} ${bike.model} (${bike.imgKey})...`);
        const imgUrl = await fetchImage(bike.imgKey);
        
        await db.run(`INSERT INTO motorcycles 
            (brand, model, year, cc, hp, fuel_consumption, weight, top_speed, price, image_url) 
            VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`, 
            [bike.brand, bike.model, bike.year, bike.cc, bike.hp, bike.fuel_consumption, bike.weight, bike.top_speed, bike.price, imgUrl]);
        console.log(`Inserted ${bike.brand} ${bike.model} with image ${imgUrl}`);
    }
    
    console.log('Database seeded successfully with real images!');
    process.exit(0);
}

runSeed();
