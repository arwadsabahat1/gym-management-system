const mongoose = require("mongoose");

const TrainerSchema = new mongoose.Schema({
    name: String,
    specialization: String,
    experience: Number,
    phone: String
});

module.exports = mongoose.model("Trainer", TrainerSchema);