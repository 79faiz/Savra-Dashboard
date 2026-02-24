const express = require("express");
const cors = require("cors");
const connectDB = require("./config/db");

const teacherRoutes = require("./routes/teacherRoutes");
const statsRoutes = require("./routes/statsRoutes");
const performanceRoutes = require("./routes/performanceRoutes");

connectDB();

const app = express();
app.use(cors());
app.use(express.json());

// MOUNT ALL ROUTES CORRECTLY
app.use("/api", teacherRoutes);
app.use("/api", statsRoutes);
app.use("/api", performanceRoutes);

app.get("/", (req, res) => {
  res.send("API is running...");
});

app.listen(5000, () => console.log("Server running on port 5000"));