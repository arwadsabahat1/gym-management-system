const express = require("express");
const router = express.Router();
const Plan = require("../models/Plan");

router.get("/", async (req, res) => {
    const plans = await Plan.find();
    res.render("plans/plans", { plans });
});

router.get("/new", (req, res) => {
    res.render("plans/addPlan");
});

router.post("/", async (req, res) => {
    await Plan.create(req.body);
    res.redirect("/plans");
});

router.get("/edit/:id", async (req, res) => {
    const plan = await Plan.findById(req.params.id);
    res.render("plans/editPlan", { plan });
});

router.post("/update/:id", async (req, res) => {
    await Plan.findByIdAndUpdate(req.params.id, req.body);
    res.redirect("/plans");
});

router.post("/delete/:id", async (req, res) => {
    await Plan.findByIdAndDelete(req.params.id);
    res.redirect("/plans");
});

module.exports = router;