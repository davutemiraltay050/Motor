const express = require('express');
const { getDb } = require('../database/db');
const { authMiddleware, adminMiddleware } = require('./auth');
const router = express.Router();

// Get all motorcycles with optional search and filter
router.get('/', async (req, res) => {
    try {
        const { search, minCc, maxCc, minPrice, maxPrice, sortBy, sortOrder } = req.query;
        let query = 'SELECT * FROM motorcycles WHERE 1=1';
        let params = [];

        if (search) {
            query += ' AND (brand LIKE ? OR model LIKE ?)';
            params.push(`%${search}%`, `%${search}%`);
        }
        if (minCc) {
            query += ' AND cc >= ?';
            params.push(minCc);
        }
        if (maxCc) {
            query += ' AND cc <= ?';
            params.push(maxCc);
        }
        if (minPrice) {
            query += ' AND price >= ?';
            params.push(minPrice);
        }
        if (maxPrice) {
            query += ' AND price <= ?';
            params.push(maxPrice);
        }

        const allowedSortFields = ['price', 'cc', 'year'];
        const allowedSortOrders = ['ASC', 'DESC'];

        let orderClause = ' ORDER BY id DESC';
        if (sortBy && allowedSortFields.includes(sortBy)) {
            const order = (sortOrder && allowedSortOrders.includes(sortOrder.toUpperCase())) ? sortOrder.toUpperCase() : 'ASC';
            orderClause = ` ORDER BY ${sortBy} ${order}`;
        }
        query += orderClause;

        const db = await getDb();
        const motorcycles = await db.all(query, params);
        res.json(motorcycles);
    } catch (error) {
        res.status(500).json({ error: 'Sunucu hatası' });
    }
});

// Get a single motorcycle by id
router.get('/:id', async (req, res) => {
    try {
        const db = await getDb();
        const motorcycle = await db.get('SELECT * FROM motorcycles WHERE id = ?', [req.params.id]);
        if (!motorcycle) {
            return res.status(404).json({ error: 'Motosiklet bulunamadı' });
        }
        res.json(motorcycle);
    } catch (error) {
        res.status(500).json({ error: 'Sunucu hatası' });
    }
});

// Add a new motorcycle (Admin only)
router.post('/', authMiddleware, adminMiddleware, async (req, res) => {
    const { brand, model, year, cc, hp, fuel_consumption, weight, top_speed, price, image_url } = req.body;
    try {
        const db = await getDb();
        const result = await db.run(`INSERT INTO motorcycles 
            (brand, model, year, cc, hp, fuel_consumption, weight, top_speed, price, image_url) 
            VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`, 
            [brand, model, year, cc, hp, fuel_consumption, weight, top_speed, price, image_url]);
        
        res.status(201).json({ id: result.lastID, message: 'Motosiklet başarıyla eklendi' });
    } catch (error) {
        res.status(500).json({ error: 'Ekleme işlemi başarısız' });
    }
});

// Delete a motorcycle (Admin only)
router.delete('/:id', authMiddleware, adminMiddleware, async (req, res) => {
    try {
        const db = await getDb();
        await db.run('DELETE FROM motorcycles WHERE id = ?', [req.params.id]);
        res.json({ message: 'Motosiklet silindi' });
    } catch (error) {
        res.status(500).json({ error: 'Silme işlemi başarısız' });
    }
});

module.exports = router;
