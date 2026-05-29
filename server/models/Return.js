import mongoose from 'mongoose';

const signalSchema = new mongoose.Schema({
    score: Number,
    status: String,   // 'pass' | 'warn' | 'fail'
    detail: String,
}, { _id: false });

const damageOriginSchema = new mongoose.Schema({
    verdict: String,   // 'manufacturing_defect' | 'uncertain' | 'shipping_damage' | 'not_applicable'
    confidence: Number,
    signals: {
        temporal: signalSchema,
        pattern: signalSchema,
        wear: signalSchema,
        batch: signalSchema,
        behavioral: signalSchema,
        consistency: signalSchema,
    },
}, { _id: false });

const returnSchema = new mongoose.Schema({
    id: { type: String, required: true, unique: true },
    orderId: { type: String, required: true },
    customer: String,
    product: String,
    reason: String,
    date: String,
    status: { type: String, default: 'processing' },  // 'auto_approved' | 'flagged' | 'processing'
    resolution: { type: String, default: 'pending' },     // 'exchange' | 'store_credit' | 'refund' | 'pending'
    aiRiskScore: Number,
    damageOrigin: damageOriginSchema,
    amount: Number,
}, { timestamps: true });

export default mongoose.model('Return', returnSchema);
