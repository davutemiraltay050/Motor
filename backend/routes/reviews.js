const express = require('express');
const { getDb } = require('../database/db');
const { authMiddleware } = require('./auth');
const router = express.Router();

// Get reviews for a specific motorcycle
router.get('/:motorcycle_id', async (req, res) => {
    try {
        const db = await getDb();
        const reviews = await db.all(`
            SELECT r.*, u.name as user_name 
            FROM reviews r 
            JOIN users u ON r.user_id = u.id 
            WHERE r.motorcycle_id = ?
            ORDER BY r.created_at DESC
        `, [req.params.motorcycle_id]);
        res.json(reviews);
    } catch (error) {
        res.status(500).json({ error: 'Sunucu hatası' });
    }
});

// Add a review (Logged-in users only)
router.post('/', authMiddleware, async (req, res) => {
    const { motorcycle_id, rating, comment } = req.body;
    const user_id = req.user.id;

    if (!rating || rating < 1 || rating > 5) {
        return res.status(400).json({ error: 'Geçerli bir puan (1-5) vermelisiniz' });
    }

    try {
        const db = await getDb();
        // Check if user already reviewed this motorcycle
        const existing = await db.get('SELECT * FROM reviews WHERE user_id = ? AND motorcycle_id = ?', [user_id, motorcycle_id]);
        if (existing) {
            return res.status(400).json({ error: 'Bu motosiklete zaten bir değerlendirme yaptınız.' });
        }

        const result = await db.run(
            'INSERT INTO reviews (user_id, motorcycle_id, rating, comment) VALUES (?, ?, ?, ?)',
            [user_id, motorcycle_id, rating, comment]
        );
        res.status(201).json({ id: result.lastID, message: 'Yorum eklendi' });
    } catch (error) {
        res.status(500).json({ error: 'Yorum eklenirken hata oluştu' });
    }
});

module.exports = router;
