const sqlite3 = require('sqlite3').verbose();
const { open } = require('sqlite');
const path = require('path');
const bcrypt = require('bcryptjs');

let dbPromise;

async function setupDatabase() {
    const db = await open({
        filename: path.join(__dirname, 'motoweb.sqlite'),
        driver: sqlite3.Database
    });

    await db.exec(`
        CREATE TABLE IF NOT EXISTS users (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            name TEXT NOT NULL,
            email TEXT UNIQUE NOT NULL,
            password TEXT NOT NULL,
            role TEXT DEFAULT 'user'
        );

        CREATE TABLE IF NOT EXISTS motorcycles (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            brand TEXT NOT NULL,
            model TEXT NOT NULL,
            year INTEGER NOT NULL,
            cc INTEGER NOT NULL,
            hp INTEGER NOT NULL,
            fuel_consumption REAL NOT NULL,
            weight INTEGER NOT NULL,
            top_speed INTEGER NOT NULL,
            price REAL NOT NULL,
            image_url TEXT
        );

        CREATE TABLE IF NOT EXISTS reviews (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            user_id INTEGER NOT NULL,
            motorcycle_id INTEGER NOT NULL,
            rating INTEGER NOT NULL,
            comment TEXT,
            created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
            FOREIGN KEY (user_id) REFERENCES users (id),
            FOREIGN KEY (motorcycle_id) REFERENCES motorcycles (id)
        );
    `);

    // Seed dummy data if empty
    const adminCount = await db.get("SELECT COUNT(*) as count FROM users WHERE role = 'admin'");
    if (adminCount.count === 0) {
        const hashedAdminPassword = await bcrypt.hash('admin123', 10);
        await db.run("INSERT INTO users (name, email, password, role) VALUES (?, ?, ?, ?)", 
            ['Admin User', 'admin@motoweb.com', hashedAdminPassword, 'admin']);
    }

    const mcCount = await db.get("SELECT COUNT(*) as count FROM motorcycles");
    if (mcCount.count === 0) {
        const dummyMotos = [
            ['Yamaha', 'MT-07', 2024, 689, 73, 4.2, 184, 214, 350000, 'https://cdn.pixabay.com/photo/2016/04/07/06/53/bmw-1313343_1280.jpg'], // Using random bikes for placeholder images
            ['Honda', 'CBR600RR', 2023, 599, 119, 5.5, 194, 250, 480000, 'https://cdn.pixabay.com/photo/2016/11/18/15/40/motorcycle-1835352_1280.jpg'],
            ['Kawasaki', 'Ninja 400', 2023, 399, 45, 3.8, 168, 190, 220000, 'https://cdn.pixabay.com/photo/2014/10/22/17/25/motorcycle-498244_1280.jpg'],
            ['Ducati', 'Panigale V4', 2024, 1103, 214, 7.6, 198, 299, 1200000, 'https://cdn.pixabay.com/photo/2016/04/07/06/53/bmw-1313343_1280.jpg'],
            ['KTM', '390 Duke', 2024, 373, 44, 3.4, 165, 160, 250000, 'https://cdn.pixabay.com/photo/2016/11/18/15/40/motorcycle-1835352_1280.jpg']
        ];
        
        for (const moto of dummyMotos) {
            await db.run(`INSERT INTO motorcycles 
                (brand, model, year, cc, hp, fuel_consumption, weight, top_speed, price, image_url) 
                VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`, moto);
        }
    }

    return db;
}

dbPromise = setupDatabase();

module.exports = {
    getDb: () => dbPromise
};
