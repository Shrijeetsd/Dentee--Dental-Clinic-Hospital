import mongoose from 'mongoose';

const accountSchema = new mongoose.Schema({
    title: { type: String, required: true },
    category: { type: String, required: true },
    amount: { type: Number, required: true },
    type: { type: String, enum: ['payment', 'bill', 'deposit', 'withdrawal'], required: true },
    date: { type: Date, default: Date.now },
    method: { type: String, enum: ['cash', 'card', 'bank_transfer'] },
    status: { type: String, enum: ['cleared', 'pending'], default: 'pending' }
}, { timestamps: true });

export const Account = mongoose.model('Account', accountSchema);
