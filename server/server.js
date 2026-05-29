import express from 'express';
import mongoose from 'mongoose';
import cors from 'cors';
import ordersRouter from './routes/orders.js';
import returnsRouter from './routes/returns.js';
import productsRouter from './routes/products.js';

const app = express();
const PORT = 4000;
const MONGO_URI = 'mongodb://localhost:27017/openleaf';

// Middleware
app.use(cors());
app.use(express.json());

// Connect to MongoDB
mongoose.connect(MONGO_URI)
    .then(() => console.log('✅ Connected to MongoDB — openleaf'))
    .catch(err => console.error('❌ MongoDB connection error:', err));

// Routes
app.use('/api/orders', ordersRouter);
app.use('/api/returns', returnsRouter);
app.use('/api/products', productsRouter);

// Health check
app.get('/api/health', (req, res) => {
    res.json({ status: 'ok', db: mongoose.connection.readyState === 1 ? 'connected' : 'disconnected' });
});

app.listen(PORT, () => {
    console.log(`🍃 OpenLeaf API running on http://localhost:${PORT}`);
});
