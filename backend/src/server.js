const express = require("express");
const cors = require("cors");

const blueprintRoutes = require("./routes/blueprints");
const contractRoutes = require("./routes/contracts");

const app = express();
app.use(cors());
app.use(express.json());

app.use("/blueprints", blueprintRoutes);
app.use("/contracts", contractRoutes);

app.listen(5000, () => {
  console.log("Backend running on port 5000");
});
