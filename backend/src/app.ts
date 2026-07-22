import express from "express";
import router from "./routes/index";
import productRoute from "./routes/productRoute";
import userRoute from "./routes/userRoute";


const app = express();

app.use(express.json());

app.use(router);

app.use(productRoute);

app.use(userRoute);

app.use((req, res) => {
  res.status(404).json({
    success: false,
    message: "Endpoint tidak ditemukan",
  });
});


export default app;