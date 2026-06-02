const express = require('express');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const { getDb } = require('../database/db');
const router = express.Router();

const SECRET_KEY = 'super_secret_motoweb_key'; // In real app use process.env.JWT_SECRET

router.post('/register', async (req, res) => {
    const { name, email, password } = req.body;
    try {
        const db = await getDb();
        const existing = await db.get('SELECT * FROM users WHERE email = ?', [email]);
        if (existing) {
            return res.status(400).json({ error: 'Bu e-posta zaten kayıtlı.' });
        }
        
        const hashed = await bcrypt.hash(password, 10);
        const result = await db.run('INSERT INTO users (name, email, password) VALUES (?, ?, ?)', [name, email, hashed]);
        
        const token = jwt.sign({ id: result.lastID, email, role: 'user' }, SECRET_KEY, { expiresIn: '24h' });
        res.status(201).json({ message: 'Kayıt başarılı', token, user: { id: result.lastID, name, email, role: 'user' } });
    } catch (error) {
        res.status(500).json({ error: 'Sunucu hatası' });
    }
});

router.post('/login', async (req, res) => {
    const { email, password } = req.body;
    try {
        const db = await getDb();
        const user = await db.get('SELECT * FROM users WHERE email = ?', [email]);
        if (!user) {
            return res.status(400).json({ error: 'Geçersiz e-posta veya şifre.' });
        }
        
        const isMatch = await bcrypt.compare(password, user.password);
        if (!isMatch) {
            return res.status(400).json({ error: 'Geçersiz e-posta veya şifre.' });
        }
        
        const token = jwt.sign({ id: user.id, email: user.email, role: user.role }, SECRET_KEY, { expiresIn: '24h' });
        res.json({ message: 'Giriş başarılı', token, user: { id: user.id, name: user.name, email: user.email, role: user.role } });
    } catch (error) {
        res.status(500).json({ error: 'Sunucu hatası' });
    }
});

// Middleware for auth
const authMiddleware = (req, res, next) => {
    const token = req.headers.authorization?.split(' ')[1];
    if (!token) return res.status(401).json({ error: 'Erişim reddedildi' });
    try {
        const verified = jwt.verify(token, SECRET_KEY);
        req.user = verified;
        next();
    } catch (error) {
        res.status(400).json({ error: 'Geçersiz token' });
    }
};

const adminMiddleware = (req, res, next) => {
    if (req.user.role !== 'admin') {
        return res.status(403).json({ error: 'Sadece yöneticiler bu işlemi yapabilir' });
    }
    next();
};

module.exports = router;
module.exports.authMiddleware = authMiddleware;
module.exports.adminMiddleware = adminMiddleware;
