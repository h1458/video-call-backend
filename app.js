const express = require("express");
const cors = require("cors");
const rootRoutes = require("./routes/rootRoutes");

const app = express();
app.use(cors());
app.use(express.json());

// HTTP routes
app.use("/", rootRoutes);

module.exports = app;
