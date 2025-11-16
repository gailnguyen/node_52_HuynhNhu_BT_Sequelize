import { responseSuccess } from "../common/helpers/response.helper.js";
import orderService from "../services/order.service.js";

const orderController = {
  order: async (req, res, next) => {
    const result = await orderService.order(req);
    const resSuccess = responseSuccess(result, "Đặt hàng thành công");
    res.status(resSuccess.statusCode).json(resSuccess);
  },
};

export default orderController;
