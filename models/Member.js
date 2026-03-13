const mongoose = require("mongoose");

const MemberSchema = new mongoose.Schema({
    name: String,
    age: Number,
    phone: String,
    plan: String,
    joinDate: Date
});

module.exports = mongoose.model("Member", MemberSchema);