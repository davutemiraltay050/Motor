const { getDb } = require('./database/db');

const newBikes = [
    // 20 Distinct
    { brand: 'Kawasaki', model: 'Z900', year: 2023, cc: 948, hp: 125, fuel_consumption: 5.5, weight: 212, top_speed: 240, price: 420000, query: 'Kawasaki Z900' },
    { brand: 'Honda', model: 'CB650R', year: 2024, cc: 649, hp: 94, fuel_consumption: 4.9, weight: 202, top_speed: 210, price: 380000, query: 'Honda CB650R' },
    { brand: 'Yamaha', model: 'Tracer 9', year: 2023, cc: 890, hp: 119, fuel_consumption: 5.0, weight: 213, top_speed: 220, price: 460000, query: 'Yamaha Tracer 900' },
    { brand: 'Suzuki', model: 'GSX-R1000', year: 2024, cc: 999, hp: 199, fuel_consumption: 6.2, weight: 202, top_speed: 299, price: 850000, query: 'Suzuki GSX-R1000' },
    { brand: 'Ducati', model: 'Monster', year: 2023, cc: 937, hp: 111, fuel_consumption: 5.2, weight: 188, top_speed: 225, price: 490000, query: 'Ducati Monster' },
    { brand: 'Triumph', model: 'Bonneville T120', year: 2023, cc: 1200, hp: 80, fuel_consumption: 4.7, weight: 236, top_speed: 185, price: 510000, query: 'Triumph Bonneville T120' },
    { brand: 'KTM', model: '1290 Super Duke R', year: 2024, cc: 1301, hp: 180, fuel_consumption: 6.1, weight: 189, top_speed: 280, price: 920000, query: 'KTM 1290 Super Duke R' },
    { brand: 'BMW', model: 'R 1250 GS', year: 2024, cc: 1254, hp: 136, fuel_consumption: 4.75, weight: 249, top_speed: 210, price: 1050000, query: 'BMW R1200GS' },
    { brand: 'Aprilia', model: 'Tuono V4', year: 2023, cc: 1077, hp: 175, fuel_consumption: 7.2, weight: 209, top_speed: 280, price: 880000, query: 'Aprilia Tuono' },
    { brand: 'Yamaha', model: 'TMAX', year: 2024, cc: 562, hp: 47, fuel_consumption: 4.8, weight: 218, top_speed: 165, price: 480000, query: 'Yamaha TMAX' },
    { brand: 'Kawasaki', model: 'Versys 650', year: 2023, cc: 649, hp: 67, fuel_consumption: 4.5, weight: 219, top_speed: 195, price: 340000, query: 'Kawasaki Versys' },
    { brand: 'Harley-Davidson', model: 'Iron 883', year: 2022, cc: 883, hp: 51, fuel_consumption: 4.8, weight: 256, top_speed: 160, price: 550000, query: 'Harley-Davidson Sportster' },
    { brand: 'Indian', model: 'Scout Bobber', year: 2023, cc: 1133, hp: 100, fuel_consumption: 5.0, weight: 252, top_speed: 190, price: 680000, query: 'Indian Scout (motorcycle)' },
    { brand: 'Honda', model: 'Gold Wing', year: 2024, cc: 1833, hp: 126, fuel_consumption: 5.6, weight: 385, top_speed: 210, price: 1450000, query: 'Honda Gold Wing' },
    { brand: 'Suzuki', model: 'V-Strom 650', year: 2023, cc: 645, hp: 70, fuel_consumption: 4.2, weight: 213, top_speed: 190, price: 320000, query: 'Suzuki V-Strom 650' },
    { brand: 'Husqvarna', model: 'Svartpilen 401', year: 2024, cc: 373, hp: 44, fuel_consumption: 3.6, weight: 152, top_speed: 165, price: 260000, query: 'Husqvarna Svartpilen' },
    { brand: 'MV Agusta', model: 'F3 800', year: 2023, cc: 798, hp: 147, fuel_consumption: 6.0, weight: 173, top_speed: 240, price: 890000, query: 'MV Agusta F3' },
    { brand: 'Yamaha', model: 'XSR900', year: 2023, cc: 890, hp: 119, fuel_consumption: 5.0, weight: 193, top_speed: 220, price: 440000, query: 'Yamaha XSR900' },
    { brand: 'KTM', model: '890 Adventure', year: 2023, cc: 889, hp: 105, fuel_consumption: 4.5, weight: 196, top_speed: 200, price: 540000, query: 'KTM 890 Adventure' },
    { brand: 'Kawasaki', model: 'Vulcan S', year: 2024, cc: 649, hp: 61, fuel_consumption: 4.4, weight: 226, top_speed: 180, price: 310000, query: 'Kawasaki Vulcan' },

    // 10 Cheap/Budget
    { brand: 'Honda', model: 'CB125F', year: 2023, cc: 124, hp: 10, fuel_consumption: 1.5, weight: 117, top_speed: 95, price: 65000, query: 'Honda CB125F' },
    { brand: 'Yamaha', model: 'YBR 125', year: 2022, cc: 124, hp: 10, fuel_consumption: 2.0, weight: 114, top_speed: 100, price: 60000, query: 'Yamaha YBR 125' },
    { brand: 'Bajaj', model: 'Pulsar 150', year: 2023, cc: 149, hp: 14, fuel_consumption: 2.1, weight: 148, top_speed: 115, price: 70000, query: 'Bajaj Pulsar 150' },
    { brand: 'TVS', model: 'Apache RTR 160', year: 2023, cc: 159, hp: 15, fuel_consumption: 2.2, weight: 139, top_speed: 118, price: 72000, query: 'TVS Apache' },
    { brand: 'Honda', model: 'CG 125', year: 2022, cc: 124, hp: 11, fuel_consumption: 2.2, weight: 113, top_speed: 105, price: 58000, query: 'Honda CG125' },
    { brand: 'Hero', model: 'Splendor Plus', year: 2024, cc: 97, hp: 8, fuel_consumption: 1.4, weight: 112, top_speed: 85, price: 45000, query: 'Hero Splendor' },
    { brand: 'Suzuki', model: 'Gixxer 155', year: 2023, cc: 155, hp: 13, fuel_consumption: 2.1, weight: 141, top_speed: 115, price: 85000, query: 'Suzuki Gixxer' },
    { brand: 'Yamaha', model: 'FZ-FI', year: 2023, cc: 149, hp: 12, fuel_consumption: 2.0, weight: 135, top_speed: 112, price: 88000, query: 'Yamaha FZ16' },
    { brand: 'Honda', model: 'Dio', year: 2023, cc: 109, hp: 8, fuel_consumption: 1.8, weight: 105, top_speed: 85, price: 55000, query: 'Honda Dio' },
    { brand: 'Bajaj', model: 'Discover 125', year: 2022, cc: 124, hp: 11, fuel_consumption: 1.9, weight: 120, top_speed: 100, price: 62000, query: 'Bajaj Discover' }
];

async function fetchImageDynamically(queryStr) {
    try {
        const url = `https://en.wikipedia.org/w/api.php?action=query&prop=pageimages&generator=search&gsrsearch=${encodeURIComponent(queryStr)}&gsrlimit=1&format=json&pithumbsize=800`;
        const res = await fetch(url);
        const data = await res.json();
        
        if (data.query && data.query.pages) {
            const pages = data.query.pages;
            const pageId = Object.keys(pages)[0];
            if (pages[pageId] && pages[pageId].thumbnail) {
                return pages[pageId].thumbnail.source;
            }
        }
    } catch (e) {
        console.error("Error fetching for", queryStr);
    }
    // Fallback known image
    return "https://cdn.pixabay.com/photo/2016/04/07/06/53/bmw-1313343_1280.jpg"; 
}

async function runSeed() {
    console.log('Connecting to DB...');
    const db = await getDb();
    
    for (const bike of newBikes) {
        console.log(`Fetching image for ${bike.brand} ${bike.model} ...`);
        const imgUrl = await fetchImageDynamically(bike.query);
        
        await db.run(`INSERT INTO motorcycles 
            (brand, model, year, cc, hp, fuel_consumption, weight, top_speed, price, image_url) 
            VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`, 
            [bike.brand, bike.model, bike.year, bike.cc, bike.hp, bike.fuel_consumption, bike.weight, bike.top_speed, bike.price, imgUrl]);
        console.log(`Inserted ${bike.brand} ${bike.model} with image ${imgUrl}`);
    }
    
    console.log('30 new motorcycles added successfully!');
    process.exit(0);
}

runSeed();
