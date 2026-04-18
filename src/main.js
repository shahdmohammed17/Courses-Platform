
import dotenv from "dotenv";
dotenv.config();

import app from "./app.js";
import dbConnection from "./database/connecion.js";

const PORT = process.env.PORT || 3000;

dbConnection();

app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});