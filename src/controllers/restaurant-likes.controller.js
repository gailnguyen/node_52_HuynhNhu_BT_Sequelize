import { responseSuccess } from "../common/helpers/response.helper.js";
import resLikeService from "../services/restaurant-likes.service.js";

const resLikesController = {
  like: async (req, res, next) => {
    const result = await resLikeService.like(req);
    const resSuccess = responseSuccess(result, "Đã like thành công");
    res.status(resSuccess.statusCode).json(resSuccess);
  },

  unlike: async (req, res, next) => {
    const result = await resLikeService.unlike(req);
    const resSuccess = responseSuccess(result, "Bỏ like thành công");
    res.status(resSuccess.statusCode).json(resSuccess);
  },

  getLikeByResId: async (req, res, next) => {
    const result = await resLikeService.getLikeByResId(req);
    const resSuccess = responseSuccess(
      result,
      "Lấy DS like theo id nhà hàng thành công"
    );
    res.status(resSuccess.statusCode).json(resSuccess);
  },

  getLikeByUserId: async (req, res, next) => {
    const result = await resLikeService.getLikeByUserId(req);
    const resSuccess = responseSuccess(
      result,
      "Lấy DS like theo id user thành công"
    );
    res.status(resSuccess.statusCode).json(resSuccess);
  },
};

export default resLikesController;
