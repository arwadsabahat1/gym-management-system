const express = require("express");
const bodyParser = require("body-parser");
const path = require("path");
const dotenv = require("dotenv");

const connectDB = require("./config/db");

dotenv.config();

const app = express();

connectDB();

app.set("view engine", "ejs");

app.use(bodyParser.urlencoded({ extended: true }));

app.use(express.static(path.join(__dirname, "public")));

app.use("/members", require("./routes/memberRoutes"));
app.use("/trainers", require("./routes/trainerRoutes"));
app.use("/plans", require("./routes/planRoutes"));
app.use("/payments", require("./routes/paymentRoutes"));

app.get("/", (req, res) => {
    res.render("index");
});

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});