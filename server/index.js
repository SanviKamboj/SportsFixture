// const express = require("express");
// const mongoose = require("mongoose");
// require("dotenv").config();
// const ladderRoutes = require('./routes/ladderRoutes');

// const app = express();
// app.use('/api/ladder', ladderRoutes);

// mongoose.connect(process.env.MONGODB_URL)
//     .then(() => {
//         console.log("MongoDB Connected Successfully");
//     })
//     .catch((err) => {
//         console.log("MongoDB Connection Error:", err);
//     });

// // Routes
// app.get("/", (req, res) => {
//     res.send("Server is running");
// });

// // Start Server
// const PORT = process.env.PORT || 5000;

// app.listen(PORT, () => {
//     console.log(`Server running on port ${PORT}`);
// });

const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
require("dotenv").config();

const ladderRoutes = require('./routes/ladderRoutes');

const app = express();

// ── Core middleware ──────────────────────────────────────────────
app.use(cors());            // allows the React client (different port) to call this API
app.use(express.json());    // parses JSON request bodies — required for POST/PUT routes

// ── Routes ───────────────────────────────────────────────────────
app.get("/", (req, res) => {
    res.send("Server is running");
});

app.use('/api/ladder', ladderRoutes);

// ── Database ─────────────────────────────────────────────────────
mongoose.connect(process.env.MONGODB_URL)
    .then(() => {
        console.log("MongoDB Connected Successfully");
    })
    .catch((err) => {
        console.log("MongoDB Connection Error:", err);
    });

// ── Start Server ─────────────────────────────────────────────────
const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});