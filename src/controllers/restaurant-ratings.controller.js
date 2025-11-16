import { responseSuccess } from "../common/helpers/response.helper.js";
import resRatingService from "../services/restaurant-ratings.service.js";

const resRatingController = {
  submitRate: async (req, res, next) => {
    const result = await resRatingService.submitRate(req);
    const resSuccess = responseSuccess(result, "Đánh giá thành công");
    res.status(resSuccess.statusCode).json(resSuccess);
  },
  getRateByResId: async (req, res, next) => {
    const result = await resRatingService.getRateByResId(req);
    const resSuccess = responseSuccess(
      result,
      "Lấy DS đánh giá theo id nhà hàng thành công"
    );
    res.status(resSuccess.statusCode).json(resSuccess);
  },
  getRateByUserId: async (req, res, next) => {
    const result = await resRatingService.getRateByUserId(req);
    const resSuccess = responseSuccess(
      result,
      "Lấy DS đánh giá theo id user thành công"
    );
    res.status(resSuccess.statusCode).json(resSuccess);
  },
};

export default resRatingController;
