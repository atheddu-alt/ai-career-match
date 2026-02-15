require("dotenv").config();
const express = require("express");
const cors = require("cors");
const analyzeRoute = require("./routes/analyzeRoute");
const testRoute = require("./routes/testRoute");


const app = express();

app.use(cors());
app.use(express.json());

app.get("/", (req, res) => {
  res.send("AI Career Match Server Running");
});

const PORT = 3000;
app.use("/api", testRoute);
app.use("/api", analyzeRoute);
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
