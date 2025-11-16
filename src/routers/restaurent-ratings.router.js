import express from "express";
import resRatingController from "../controllers/restaurant-ratings.controller.js";

const resRatingsRouter = express.Router();

// RATE
// thêm đánh giá
resRatingsRouter.post("/rate/:resId", resRatingController.submitRate);

// lấy danh sách theo đối tượng
resRatingsRouter.get("/res/:resId", resRatingController.getRateByResId);

resRatingsRouter.get("/user/:userId", resRatingController.getRateByUserId);

export default resRatingsRouter;
