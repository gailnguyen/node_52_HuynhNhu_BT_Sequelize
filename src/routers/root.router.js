import express from "express";
import resLikesRouter from "./restaurant-likes.router.js";
import resRatingsRouter from "./restaurent-ratings.router.js";
import orderRouter from "./order.router.js";

const rootRouter = express.Router();
rootRouter.use("/res-like", resLikesRouter);

rootRouter.use("/res-rate", resRatingsRouter);

rootRouter.use("/order", orderRouter);

export default rootRouter;
