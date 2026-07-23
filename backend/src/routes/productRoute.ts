import { Router } from "express";

import {
  createProduct,
  getProducts,
  getProduct,
  updateProduct,
  deleteProduct,
} from "../controllers/productController";

import { authentication } from "../middlewares/authentication";
import { authorization } from "../middlewares/authorization";

const router = Router();

router.get("/products", getProducts);

router.get("/products/:id", getProduct);

router.post("/products", createProduct);

router.put("/products/:id", updateProduct);

router.delete(
    "/products/:id",
    authentication,
    authorization,
    deleteProduct
);

export default router;