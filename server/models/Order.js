import mongoose from 'mongoose';

const orderItemSchema = new mongoose.Schema({
    productId: String,
    name: String,
    category: String,
    price: Number,
    color: String,
    size: String,
    sku: String,
    batchId: String,
    quantity: Number,
}, { _id: false });

const orderSchema = new mongoose.Schema({
    id: { type: String, required: true, unique: true },
    email: { type: String, required: true },
    customerName: { type: String, required: true },
    date: String,
    deliveryDate: String,
    status: { type: String, default: 'delivered' },
    items: [orderItemSchema],
    total: Number,
    accountAge: Number,   // months
    previousReturns: Number,
}, { timestamps: true });

export default mongoose.model('Order', orderSchema);
