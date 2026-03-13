const mongoose = require("mongoose");

const PaymentSchema = new mongoose.Schema({
    memberName: String,
    amount: Number,
    plan: String,
    date: Date
});

module.exports = mongoose.model("Payment", PaymentSchema);