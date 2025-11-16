import express from "express";
import resLikesController from "../controllers/restaurant-likes.controller.js";

const resLikesRouter = express.Router();

// LIKE
// thêm like-bỏ like
resLikesRouter.post("/likes/:resId", resLikesController.like);

resLikesRouter.delete("/unlikes/:resId", resLikesController.unlike);

// lấy danh sách theo đối tượng
resLikesRouter.get("/restaurant/:resId", resLikesController.getLikeByResId);

resLikesRouter.get("/user/:userId", resLikesController.getLikeByUserId);

export default resLikesRouter;
