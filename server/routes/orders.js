import express from 'express';
import Order from '../models/Order.js';

const router = express.Router();

// GET /api/orders/lookup?query=ORD-2024-78432  or  ?query=rahul.sharma@email.com
// Used by: OrderLookup.jsx
router.get('/lookup', async (req, res) => {
    try {
        const { query } = req.query;
        if (!query) return res.status(400).json({ error: 'Query parameter required' });

        // Search by order ID or email
        const order = await Order.findOne({
            $or: [
                { id: query.trim() },
                { email: query.trim().toLowerCase() },
            ]
        });

        if (!order) return res.status(404).json({ error: 'Order not found' });
        res.json(order);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

// GET /api/orders/:orderId
router.get('/:orderId', async (req, res) => {
    try {
        const order = await Order.findOne({ id: req.params.orderId });
        if (!order) return res.status(404).json({ error: 'Order not found' });
        res.json(order);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

export default router;
