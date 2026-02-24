import mongoose from "mongoose";


const orderSchema = new mongoose.Schema({
    _id: String,
    customerName: String,
    items: [{
        name: String,
        quantity: Number,
        price: Number
    }],
    status: String,
    totalAmount: Number, 
    createdAt: Date,
    updatedAt: Date
});

export default mongoose.model('Order', orderSchema);