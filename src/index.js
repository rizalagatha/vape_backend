require("dotenv").config(); // Paling atas
const express = require("express");
const cors = require("cors");
const authRoutes = require("./routes/authRoutes");
const barangRoutes = require("./routes/barangRoutes");

const app = express();
app.use(
  cors({
    origin: "http://localhost:5173", // Origin frontend kamu
    methods: ["GET", "POST", "PUT", "DELETE"],
    allowedHeaders: ["Content-Type", "Authorization"],
  }),
);
app.use(express.json());

// Routes
app.use("/api/auth", authRoutes);
app.use("/api/barang", barangRoutes);

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
