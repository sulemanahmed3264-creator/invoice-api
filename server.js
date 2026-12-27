const express = require("express");
const cors = require("cors");
require("dotenv").config();

const app = express();

app.use(cors());
app.use(express.json());
app.use("/api/invoices", require("./routes/invoiceRoutes"));
app.use("/api/auth", require("./routes/authRoutes"));
app.get("/", (req, res) => {
  res.send("Invoice API is running");
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));

const connectDB = require("./config/db");
connectDB();