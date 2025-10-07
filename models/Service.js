const mongoose = require("mongoose");

const ServiceSchema = new mongoose.Schema({
    categoryId: {
        type: mongoose.Schema.Types.ObjectId,
        required: true,
    },
    serviceName: {
        type: String,
        required: true,
    },
    type: {
        type: String,
        enum: ["Normal","VIP"],
        default: "active"
    },
}, { timestamps: true });

module.exports = mongoose.model("Service", ServiceSchema);