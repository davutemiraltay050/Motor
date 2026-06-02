const express = require('express');
const cors = require('cors');
const authRoutes = require('./routes/auth');
const motorcycleRoutes = require('./routes/motorcycles');
const reviewRoutes = require('./routes/reviews');

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());

// Routes
app.use('/api/auth', authRoutes);
app.use('/api/motorcycles', motorcycleRoutes);
app.use('/api/reviews', reviewRoutes);

app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});
