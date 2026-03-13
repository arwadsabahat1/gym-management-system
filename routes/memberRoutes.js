const express = require("express");
const router = express.Router();
const Member = require("../models/Member");

router.get("/", async (req, res) => {
    const members = await Member.find();
    res.render("members/members", { members });
});

router.get("/new", (req, res) => {
    res.render("members/addMember");
});

router.post("/", async (req, res) => {
    await Member.create(req.body);
    res.redirect("/members");
});

router.get("/edit/:id", async (req, res) => {
    const member = await Member.findById(req.params.id);
    res.render("members/editMember", { member });
});

router.post("/update/:id", async (req, res) => {
    await Member.findByIdAndUpdate(req.params.id, req.body);
    res.redirect("/members");
});

router.post("/delete/:id", async (req, res) => {
    await Member.findByIdAndDelete(req.params.id);
    res.redirect("/members");
});

module.exports = router;