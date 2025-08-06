const express = require("express");
const db = require("./services/dbConnect");
const router = require("./routes/userRoute");

const app = express();
const PORT = 3000;
require("./model/index");
app.use(express.json());
app.use(express.urlencoded({ extended: false }));

app.use("/api", router);
app.listen(PORT, () => {
  db.conn();
  console.log(`Server is Running at Port ${PORT}`);
});
