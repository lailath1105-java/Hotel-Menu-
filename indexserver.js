const express = require("express");
const cors = require("cors");

const billingRoutes = require("./routes/billing");

const app = express();
app.use(cors());
app.use(express.json());

app.use("/api/bill", billingRoutes);

const PORT = 5000;
app.listen(PORT, () => {
  console.log(`🔥 Bite Food POS Backend running on port ${PORT}`);
});
