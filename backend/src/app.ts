import dotenv from "dotenv";

dotenv.config();

import express from "express";
import router from "./routes/index";
import productRoute from "./routes/productRoute";
import userRoute from "./routes/userRoute";

import authRoute from "./routes/authRoute";


import path from "path";

import transferRoute from "./routes/transferRoute";

import { logger } from "./middlewares/logger";

import { apiKey } from "./middlewares/apiKey";

import { errorHandler } from "./middlewares/errorHandler";


const app = express();

app.use(express.json());

app.use(authRoute);   // login baru
app.use(router);      // route lama

app.use(logger);

app.use(userRoute);
app.use(productRoute);


// API Key hanya untuk transfer
app.use("/transfer", transferRoute, apiKey);

app.use((req, res) => {
  res.status(404).json({
    success: false,
    message: "Endpoint tidak ditemukan",
  });
});

app.use(errorHandler);

app.use(
  "/uploads",
  express.static(
    path.join(__dirname,"../public/uploads")
  )
);



export default app;