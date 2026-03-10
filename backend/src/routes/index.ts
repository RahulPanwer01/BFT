import { Router } from "express";
import { postLogin, postRegister } from "../controllers/auth-controller.js";
import { getCategories, getPagesController, getProduct, getProducts } from "../controllers/catalog-controller.js";
import { postContact } from "../controllers/contact-controller.js";
import { getOrders, postOrder } from "../controllers/order-controller.js";

export const apiRouter = Router();

apiRouter.get("/health", (_request, response) => {
  response.json({ status: "ok" });
});

apiRouter.get("/products", getProducts);
apiRouter.get("/products/:slug", getProduct);
apiRouter.get("/categories", getCategories);
apiRouter.get("/pages", getPagesController);
apiRouter.get("/orders", getOrders);
apiRouter.post("/orders", postOrder);
apiRouter.post("/contact", postContact);
apiRouter.post("/auth/login", postLogin);
apiRouter.post("/auth/register", postRegister);
