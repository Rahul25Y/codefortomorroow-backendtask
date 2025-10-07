const mongoose = require("mongoose");

const ServicePriceOptionSchema = new mongoose.Schema({
    serviceId: {
        type: mongoose.Schema.Types.ObjectId,
        required: true,
    },
    duration: {
        type: String,
        required: true,
    },
    price: { type: Number, required: true },
    type: { type: String, enum: ['Hourly', 'Weekly', 'Monthly'], required: true }

}, { timestamps: true });

module.exports = mongoose.model("ServicePriceOption", ServicePriceOptionSchema);