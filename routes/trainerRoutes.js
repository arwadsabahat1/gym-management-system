const express = require("express");
const router = express.Router();
const Trainer = require("../models/Trainer");

router.get("/", async (req, res) => {
    const trainers = await Trainer.find();
    res.render("trainers/trainers", { trainers });
});

router.get("/new", (req, res) => {
    res.render("trainers/addTrainer");
});

router.post("/", async (req, res) => {
    await Trainer.create(req.body);
    res.redirect("/trainers");
});

router.get("/edit/:id", async (req, res) => {
    const trainer = await Trainer.findById(req.params.id);
    res.render("trainers/editTrainer", { trainer });
});

router.post("/update/:id", async (req, res) => {
    await Trainer.findByIdAndUpdate(req.params.id, req.body);
    res.redirect("/trainers");
});

router.post("/delete/:id", async (req, res) => {
    await Trainer.findByIdAndDelete(req.params.id);
    res.redirect("/trainers");
});

module.exports = router;