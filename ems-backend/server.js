require("dotenv").config();

const express = require("express");
const cors = require("cors");
const app = express();

const mongoose = require("mongoose");

const employeeRoutes = require("./routes/employeeRoutes");

const loggerMiddleware = require("./middleware/loggerMiddleware");

mongoose.set("bufferCommands", false);

// Middleware
app.use(cors());
app.use(express.json());

app.use(loggerMiddleware);


// Routes

app.use("/employees", employeeRoutes);


app.get("/", (req, res) => {

  res.send("Employee Management API Running");

});

const mongoUri = process.env.MONGO_URI;

mongoose.connect(mongoUri, {
  serverSelectionTimeoutMS: 5000,
}).then(() => {
  console.log("MongoDB Connected");
}).catch((err) => {
  console.error("MongoDB Connection Error:", err.message);
});

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {

  console.log(`Server Running on Port ${PORT}`);

});
