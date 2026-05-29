import express from 'express';
import Return from '../models/Return.js';

const router = express.Router();

// GET /api/returns/analytics/overview — aggregated stats for dashboard
// ⚠️ Must be BEFORE /:returnId to avoid route conflict
router.get('/analytics/overview', async (req, res) => {
    try {
        const returns = await Return.find();
        const total = returns.length;

        const exchanges = returns.filter(r => r.resolution === 'exchange').length;
        const credits = returns.filter(r => r.resolution === 'store_credit').length;
        const refunds = returns.filter(r => r.resolution === 'refund').length;
        const autoApproved = returns.filter(r => r.status === 'auto_approved').length;
        const flagged = returns.filter(r => r.status === 'flagged').length;
        const totalAmount = returns.reduce((sum, r) => sum + (r.amount || 0), 0);
        const exchangeAmount = returns.filter(r => r.resolution === 'exchange').reduce((sum, r) => sum + (r.amount || 0), 0);

        res.json({
            totalReturns: total,
            exchangeRate: total ? Math.round((exchanges / total) * 100) : 0,
            storeCreditRate: total ? Math.round((credits / total) * 100) : 0,
            refundRate: total ? Math.round((refunds / total) * 100) : 0,
            autoApprovalRate: total ? Math.round((autoApproved / total) * 100) : 0,
            flaggedCount: flagged,
            revenueSaved: exchangeAmount,
            totalAmount,
        });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

// GET /api/returns — list all returns (used by Dashboard ReturnRequests.jsx)
// Optional filter: ?status=auto_approved | flagged | processing
router.get('/', async (req, res) => {
    try {
        const filter = {};
        if (req.query.status) filter.status = req.query.status;

        const returns = await Return.find(filter).sort({ date: -1 });
        res.json(returns);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

// GET /api/returns/:returnId
router.get('/:returnId', async (req, res) => {
    try {
        const ret = await Return.findOne({ id: req.params.returnId });
        if (!ret) return res.status(404).json({ error: 'Return not found' });
        res.json(ret);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

// POST /api/returns — create a new return (used by ReturnFlow confirmation step)
router.post('/', async (req, res) => {
    try {
        const returnData = req.body;

        // Generate return ID
        returnData.id = 'RET-' + Math.floor(100000 + Math.random() * 900000);
        returnData.date = new Date().toISOString().split('T')[0];

        const newReturn = new Return(returnData);
        await newReturn.save();
        res.status(201).json(newReturn);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

// PATCH /api/returns/:returnId — update status/resolution
router.patch('/:returnId', async (req, res) => {
    try {
        const ret = await Return.findOneAndUpdate(
            { id: req.params.returnId },
            { $set: req.body },
            { new: true }
        );
        if (!ret) return res.status(404).json({ error: 'Return not found' });
        res.json(ret);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

export default router;
