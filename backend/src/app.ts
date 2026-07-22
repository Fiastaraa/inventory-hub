import express from "express";
import router from "./routes/index";
import productRoute from "./routes/productRoute";
import userRoute from "./routes/userRoute";

import transferRoute from "./routes/transferRoute";

import { logger } from "./middlewares/logger";

import { apiKey } from "./middlewares/apiKey";

import { errorHandler } from "./middlewares/errorHandler";


const app = express();

app.use(express.json());

app.use(logger);

app.use(router);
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


export default app;