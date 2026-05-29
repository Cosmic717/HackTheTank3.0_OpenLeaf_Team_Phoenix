import express from 'express';
import Product from '../models/Product.js';

const router = express.Router();

// GET /api/products — list all products
router.get('/', async (req, res) => {
    try {
        const filter = {};
        if (req.query.category) filter.category = req.query.category;

        const products = await Product.find(filter);
        res.json(products);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

// GET /api/products/:productId
router.get('/:productId', async (req, res) => {
    try {
        const product = await Product.findOne({ id: req.params.productId });
        if (!product) return res.status(404).json({ error: 'Product not found' });
        res.json(product);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

// GET /api/products/:productId/suggestions — exchange suggestions
// Used by: SmartResolution.jsx
router.get('/:productId/suggestions', async (req, res) => {
    try {
        const product = await Product.findOne({ id: req.params.productId });
        if (!product) return res.status(404).json({ error: 'Product not found' });

        // Find similar products in same category (excluding self)
        const suggestions = await Product.find({
            category: product.category,
            id: { $ne: product.id },
        }).limit(5);

        // Also include same product different colors as top match
        const results = suggestions.map((p, i) => ({
            id: p.id,
            name: p.name,
            color: p.color,
            size: p.size,
            price: p.price,
            image: p.image,
            match: Math.max(95 - (i * 8), 70),
        }));

        res.json(results);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

export default router;
