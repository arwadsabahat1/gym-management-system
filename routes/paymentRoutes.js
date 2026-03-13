const express = require("express");
const router = express.Router();
const Payment = require("../models/Payment");

router.get("/", async (req, res) => {
    const payments = await Payment.find();
    res.render("payments/payments", { payments });
});

router.get("/new", (req, res) => {
    res.render("payments/addPayment");
});

router.post("/", async (req, res) => {
    await Payment.create(req.body);
    res.redirect("/payments");
});

module.exports = router;