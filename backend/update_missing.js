const { getDb } = require('./database/db');

async function fixImages() {
    const db = await getDb();
    
    const fixes = [
        { model: 'Versys 650', url: 'https://upload.wikimedia.org/wikipedia/commons/thumb/1/14/Kawasaki_Versys.JPG/1280px-Kawasaki_Versys.JPG' },
        { model: 'Iron 883', url: 'https://upload.wikimedia.org/wikipedia/commons/thumb/c/ca/Sportster_Iron_883_2014.jpg/1280px-Sportster_Iron_883_2014.jpg' },
        { model: 'Scout Bobber', url: 'https://upload.wikimedia.org/wikipedia/commons/thumb/c/cd/Indian_Scout_Bobber.jpg/1280px-Indian_Scout_Bobber.jpg' },
        { model: 'Gold Wing', url: 'https://upload.wikimedia.org/wikipedia/commons/thumb/7/7b/2018_Honda_Gold_Wing_Tour.jpg/1280px-2018_Honda_Gold_Wing_Tour.jpg' },
        { model: 'CG 125', url: 'https://upload.wikimedia.org/wikipedia/commons/thumb/a/ab/Honda_CG_125.jpg/1280px-Honda_CG_125.jpg' },
        { model: 'Splendor Plus', url: 'https://upload.wikimedia.org/wikipedia/commons/thumb/f/fa/Hero_Splendor_Plus.jpg/1280px-Hero_Splendor_Plus.jpg' },
        { model: 'Gixxer 155', url: 'https://upload.wikimedia.org/wikipedia/commons/thumb/0/07/Suzuki_Gixxer_155.jpg/1280px-Suzuki_Gixxer_155.jpg' },
        { model: 'FZ-FI', url: 'https://upload.wikimedia.org/wikipedia/commons/thumb/a/ac/Yamaha_FZ16.jpg/1280px-Yamaha_FZ16.jpg' },
        { model: 'Dio', url: 'https://upload.wikimedia.org/wikipedia/commons/thumb/4/4e/Honda_Dio_BS4_2017.jpg/1280px-Honda_Dio_BS4_2017.jpg' },
        { model: 'Discover 125', url: 'https://upload.wikimedia.org/wikipedia/commons/thumb/7/7b/Bajaj_Discover_125M.jpg/1280px-Bajaj_Discover_125M.jpg' }
    ];

    for (const fix of fixes) {
        await db.run('UPDATE motorcycles SET image_url = ? WHERE model = ?', [fix.url, fix.model]);
    }
    
    console.log("Fixed missing images!");
    process.exit(0);
}
fixImages();
