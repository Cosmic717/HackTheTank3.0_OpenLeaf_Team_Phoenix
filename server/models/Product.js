import mongoose from 'mongoose';

const productSchema = new mongoose.Schema({
    id: { type: String, required: true, unique: true },
    name: { type: String, required: true },
    category: { type: String, required: true },
    price: { type: Number, required: true },
    image: String,
    color: String,
    size: String,
    sku: String,
    batchId: String,
}, { timestamps: true });

export default mongoose.model('Product', productSchema);
